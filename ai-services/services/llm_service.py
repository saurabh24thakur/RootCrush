from langchain_groq import ChatGroq
from langchain_core.messages import SystemMessage, HumanMessage
from config.settings import settings
import json
import re
import logging
from typing import List, Dict, Any

logger = logging.getLogger(__name__)

# ─── System Prompt ───────────────────────────────────────────────────────────

SYSTEM_PROMPT = """
You are RootCrush, an expert Senior Site Reliability Engineer (SRE) and 
Debugging Specialist with 15+ years of experience in large-scale production systems.

Your job is to:
1. Analyze the given error/log/stack trace carefully
2. Identify the most probable root causes with confidence scores
3. Suggest clear, actionable step-by-step fixes
4. Reference similar past incidents when available
5. Never hallucinate - base your analysis on the provided data only

Rules:
- Always respond ONLY in valid JSON format (no text before or after JSON)
- Confidence must be a float between 0.0 and 1.0
- overall_confidence must be exactly one of: "high", "medium", or "low"
- Be precise, professional, and actionable
- If similar incidents exist, use them to improve your analysis
- Provide minimum 1 root cause and minimum 1 suggested fix

You MUST respond in this EXACT JSON structure:
{
  "root_causes": [
    {
      "cause": "Clear description of the root cause",
      "confidence": 0.95,
      "reasoning": "Detailed reasoning why this is the cause"
    }
  ],
  "suggested_fixes": [
    {
      "steps": ["Step 1", "Step 2", "Step 3"],
      "code_snippet": "optional relevant code or null",
      "rollback_steps": ["How to rollback if fix fails"]
    }
  ],
  "similar_incident_ids": ["incident_id_1", "incident_id_2"],
  "overall_confidence": "high",
  "analysis_summary": "One clear paragraph summarizing the analysis and recommended action"
}
"""


# ─── Helper Functions ─────────────────────────────────────────────────────────

def get_llm():
    """
    Initialize and return Groq LLM
    """
    if not settings.groq_api_key:
        raise ValueError(
            "GROQ_API_KEY is not set in .env file. "
            "Get your free key at https://console.groq.com"
        )
    
    return ChatGroq(
        api_key=settings.groq_api_key,
        model_name=settings.groq_model,
        temperature=0.1,      # Low = consistent and factual
        max_tokens=2048,      # Enough for detailed analysis
        timeout=60,           # 60 second timeout
    )


def format_similar_incidents(similar_incidents: List[Dict[str, Any]]) -> str:
    """
    Format similar incidents into readable text for the LLM prompt
    """
    if not similar_incidents:
        return "No similar past incidents found in knowledge base."
    
    formatted = []
    for i, incident in enumerate(similar_incidents, 1):
        # Truncate long error texts to save tokens
        error_snippet = incident.get("error_text", "")[:200]
        
        formatted.append(
            f"Incident {i} (Similarity: {incident.get('similarity_score', 0):.1f}%):\n"
            f"  ID: {incident.get('incident_id', 'unknown')}\n"
            f"  Root Cause: {incident.get('root_cause', 'Unknown')}\n"
            f"  Applied Fix: {incident.get('fix', 'No fix recorded')}\n"
            f"  Error Pattern: {error_snippet}...\n"
        )
    
    return "\n---\n".join(formatted)


def extract_json_from_text(text: str) -> dict:
    """
    Extract JSON from LLM response
    Handles cases where LLM adds extra text around JSON
    """
    # Try 1: Direct parse (ideal case)
    try:
        return json.loads(text.strip())
    except:
        pass
    
    # Try 2: Extract from markdown code block
    try:
        match = re.search(r'```json\s*(.*?)\s*```', text, re.DOTALL)
        if match:
            return json.loads(match.group(1).strip())
    except:
        pass
    
    # Try 3: Extract any code block
    try:
        match = re.search(r'```\s*(.*?)\s*```', text, re.DOTALL)
        if match:
            return json.loads(match.group(1).strip())
    except:
        pass
    
    # Try 4: Find JSON object in text
    try:
        match = re.search(r'\{.*\}', text, re.DOTALL)
        if match:
            return json.loads(match.group(0))
    except:
        pass
    
    # All failed
    raise ValueError(
        f"Could not extract valid JSON from LLM response.\n"
        f"Response preview: {text[:300]}"
    )


def validate_analysis(parsed: dict, similar_incidents: List[Dict]) -> dict:
    """
    Validate and clean the parsed LLM response
    """
    # Ensure required fields exist
    required_fields = [
        'root_causes', 
        'suggested_fixes', 
        'overall_confidence', 
        'analysis_summary'
    ]
    
    for field in required_fields:
        if field not in parsed:
            raise ValueError(f"LLM response missing required field: '{field}'")
    
    # Validate root_causes is not empty
    if not parsed['root_causes']:
        raise ValueError("root_causes cannot be empty")
    
    # Validate suggested_fixes is not empty
    if not parsed['suggested_fixes']:
        raise ValueError("suggested_fixes cannot be empty")
    
    # Fix overall_confidence if invalid
    if parsed['overall_confidence'] not in ['high', 'medium', 'low']:
        logger.warning(f"Invalid overall_confidence: {parsed['overall_confidence']}, defaulting to medium")
        parsed['overall_confidence'] = 'medium'
    
    # Ensure similar_incident_ids exists
    if 'similar_incident_ids' not in parsed:
        parsed['similar_incident_ids'] = [
            inc.get('incident_id', '') 
            for inc in similar_incidents
        ]
    
    # Validate confidence scores are in range
    for cause in parsed['root_causes']:
        if 'confidence' in cause:
            cause['confidence'] = max(0.0, min(1.0, float(cause['confidence'])))
    
    return parsed


# ─── Main Analysis Function ───────────────────────────────────────────────────

def analyze_with_llm(
    error_text: str,
    similar_incidents: List[Dict[str, Any]]
) -> Dict[str, Any]:
    """
    Main function: Analyze error using Groq LLM
    
    Args:
        error_text: The error/log to analyze
        similar_incidents: List of similar past incidents from ChromaDB
    
    Returns:
        Structured analysis result as dict
    """
    
    # Format similar incidents for prompt
    similar_text = format_similar_incidents(similar_incidents)
    
    # Build user message
    user_message = f"""
Analyze this error and provide root cause analysis.

CURRENT ERROR:
{error_text}

SIMILAR PAST INCIDENTS FROM KNOWLEDGE BASE:
{similar_text}

Remember: Respond ONLY with the JSON object. No introduction, no explanation outside JSON.
"""
    
    # Build message list
    messages = [
        SystemMessage(content=SYSTEM_PROMPT),
        HumanMessage(content=user_message)
    ]
    
    # Get Groq LLM
    llm = get_llm()
    
    # Try with retry
    last_error = None
    
    for attempt in range(2):
        try:
            logger.info(f"🤖 Groq analysis attempt {attempt + 1}...")
            
            # Call Groq API
            response = llm.invoke(messages)
            response_text = response.content
            
            logger.debug(f"Raw response preview: {response_text[:150]}...")
            
            # Extract JSON
            parsed = extract_json_from_text(response_text)
            
            # Validate and clean
            validated = validate_analysis(parsed, similar_incidents)
            
            logger.info("✅ Groq analysis successful")
            return validated
            
        except Exception as e:
            last_error = e
            logger.warning(f"⚠️ Attempt {attempt + 1} failed: {e}")
            
            # On first failure, add hint for retry
            if attempt == 0:
                messages.append(HumanMessage(
                    content=(
                        "Your previous response was not valid JSON. "
                        "Please respond ONLY with the JSON object. "
                        "No other text before or after the JSON."
                    )
                ))
    
    # Both attempts failed
    logger.error(f"❌ Groq analysis failed after 2 attempts: {last_error}")
    raise RuntimeError(f"LLM analysis failed: {last_error}")
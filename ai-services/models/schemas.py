from pydantic import BaseModel, Field, validator
from typing import List, Optional
from datetime import datetime

# Request Models
class AnalyzeRequest(BaseModel):
    error_text: str = Field(..., min_length=1, description="The error text to analyze")
    error_type: str = Field(default="log", description="Type of error")
    tenant_id: str = Field(..., description="Tenant ID for data isolation")
    incident_id: Optional[str] = Field(None, description="Incident ID for tracking")

class ReindexRequest(BaseModel):
    incident_id: str = Field(..., description="Incident ID")
    tenant_id: str = Field(..., description="Tenant ID")
    error_text: str = Field(..., description="Error text")
    root_cause: str = Field(..., description="Root cause identified")
    fix: str = Field(..., description="Fix applied")

# Nested Models for Response
class RootCause(BaseModel):
    cause: str = Field(..., description="Root cause description")
    confidence: float = Field(..., ge=0.0, le=1.0, description="Confidence score 0-1")
    reasoning: str = Field(..., description="Reasoning behind this cause")

class SuggestedFix(BaseModel):
    steps: List[str] = Field(..., description="Step-by-step fix instructions")
    code_snippet: Optional[str] = Field(None, description="Code snippet if applicable")
    rollback_steps: Optional[List[str]] = Field(None, description="Rollback steps if fix fails")

# Response Models
class AnalyzeResponse(BaseModel):
    root_causes: List[RootCause] = Field(..., description="List of probable root causes")
    suggested_fixes: List[SuggestedFix] = Field(..., description="List of suggested fixes")
    similar_incident_ids: List[str] = Field(default_factory=list, description="IDs of similar past incidents")
    overall_confidence: str = Field(..., pattern="^(high|medium|low)$", description="Overall confidence level")
    analysis_summary: str = Field(..., description="One paragraph summary of analysis")

    @validator('root_causes')
    def validate_root_causes(cls, v):
        if not v:
            raise ValueError("At least one root cause is required")
        return v

    @validator('suggested_fixes')
    def validate_suggested_fixes(cls, v):
        if not v:
            raise ValueError("At least one suggested fix is required")
        return v

# Health Response
class HealthResponse(BaseModel):
    status: str
    service: str
    model: str
    chroma: str
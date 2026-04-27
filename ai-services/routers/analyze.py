from fastapi import APIRouter, HTTPException, BackgroundTasks
from models.schemas import AnalyzeRequest, AnalyzeResponse, ReindexRequest
from services import db_service, rag_service, llm_service
import logging

logger = logging.getLogger(__name__)

router = APIRouter()


@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_incident(request: AnalyzeRequest):
    """
    Main endpoint: Analyze an error and return root causes + fixes
    """
    try:
        logger.info(f"📥 Analyze request for tenant: {request.tenant_id}")
        
        # Step 1: Fetch resolved incidents for this tenant from MongoDB
        logger.info("🔍 Fetching past incidents from MongoDB...")
        resolved_incidents = db_service.get_resolved_incidents(request.tenant_id)
        logger.info(f"📊 Found {len(resolved_incidents)} resolved incidents")
        
        # Step 2: Embed and store incidents in ChromaDB (only new ones)
        if resolved_incidents:
            logger.info("📦 Embedding and storing incidents in ChromaDB...")
            new_count = rag_service.embed_and_store_incidents(
                resolved_incidents, 
                request.tenant_id
            )
            logger.info(f"✅ Added {new_count} new incidents to knowledge base")
        
        # Step 3: Find similar past incidents
        logger.info("🔎 Searching for similar incidents...")
        similar_incidents = rag_service.find_similar_incidents(
            request.error_text, 
            request.tenant_id,
            top_k=5
        )
        logger.info(f"🎯 Found {len(similar_incidents)} similar incidents")
        
        # Step 4: Call LLM for analysis
        logger.info("🤖 Calling LLM for analysis...")
        analysis_result = llm_service.analyze_with_llm(
            request.error_text,
            similar_incidents
        )
        
        logger.info("✅ Analysis complete!")
        
        # Return response
        return AnalyzeResponse(**analysis_result)
        
    except ValueError as e:
        logger.error(f"❌ Validation error: {e}")
        raise HTTPException(status_code=400, detail=str(e))
        
    except RuntimeError as e:
        logger.error(f"❌ Runtime error: {e}")
        raise HTTPException(status_code=503, detail=str(e))
        
    except Exception as e:
        logger.error(f"❌ Unexpected error: {e}")
        raise HTTPException(
            status_code=500, 
            detail="Internal server error during analysis"
        )


@router.post("/reindex")
async def reindex_incident(request: ReindexRequest, background_tasks: BackgroundTasks):
    """
    Reindex a resolved incident into ChromaDB (self-learning)
    Runs in background to not block response
    """
    try:
        logger.info(f"🔄 Reindex request for incident: {request.incident_id}")
        
        # Run reindex in background
        background_tasks.add_task(
            rag_service.reindex_incident,
            request.incident_id,
            request.tenant_id,
            request.error_text,
            request.root_cause,
            request.fix
        )
        
        return {
            "success": True,
            "message": "Reindex started in background",
            "incident_id": request.incident_id
        }
        
    except Exception as e:
        logger.error(f"❌ Reindex error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/health")
async def health():
    """Health check for AI service"""
    return {
        "status": "healthy",
        "service": "rootcrush-ai",
        "endpoints": ["/api/analyze", "/api/reindex", "/api/health"]
    }
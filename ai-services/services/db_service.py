from pymongo import MongoClient
from bson import ObjectId
from config.settings import settings
import logging

logger = logging.getLogger(__name__)

# MongoDB client (singleton)
_client = None
_db = None

def initialize_db():
    """Initialize MongoDB connection"""
    global _client, _db
    try:
        _client = MongoClient(settings.mongo_uri)
        _db = _client.get_database()
        # Test connection
        _db.command('ping')
        logger.info("✅ MongoDB connected successfully")
    except Exception as e:
        logger.error(f"❌ MongoDB connection failed: {e}")
        raise

def get_resolved_incidents(tenant_id: str):
    """
    Fetch all resolved incidents for a tenant
    Returns: List of dicts with id, error_text, root_cause, fix
    """
    if _db is None:
        raise RuntimeError("Database not initialized")
    
    try:
        collection = _db.incidents
        
        # Query resolved incidents for this tenant
        cursor = collection.find({
            "tenantId": tenant_id,
            "status": "resolved",
            "isDeleted": False
        }, {
            "errorText": 1,
            "analysis.rootCauses": 1,
            "resolvedFix": 1
        })
        
        incidents = []
        for doc in cursor:
            # Extract root cause from analysis
            root_cause = "Unknown"
            if doc.get("analysis") and doc["analysis"].get("rootCauses"):
                root_cause = doc["analysis"]["rootCauses"][0].get("cause", "Unknown")
            
            # Extract fix
            fix = "No fix recorded"
            if doc.get("resolvedFix"):
                if isinstance(doc["resolvedFix"], str):
                    fix = doc["resolvedFix"]
                elif isinstance(doc["resolvedFix"], dict) and "steps" in doc["resolvedFix"]:
                    fix = "\n".join(doc["resolvedFix"]["steps"])
                else:
                    fix = str(doc["resolvedFix"])
            
            incidents.append({
                "id": str(doc["_id"]),
                "error_text": doc.get("errorText", ""),
                "root_cause": root_cause,
                "fix": fix
            })
        
        logger.info(f"📊 Found {len(incidents)} resolved incidents for tenant {tenant_id}")
        return incidents
        
    except Exception as e:
        logger.error(f"❌ Failed to fetch resolved incidents: {e}")
        return []
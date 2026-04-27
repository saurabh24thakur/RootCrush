import chromadb
from chromadb.config import Settings as ChromaSettings
from sentence_transformers import SentenceTransformer
from config.settings import settings
import logging
from typing import List, Dict, Any

logger = logging.getLogger(__name__)

# Global variables (singletons)
_embedding_model = None
_chroma_client = None

def initialize_rag_service():
    """Initialize embedding model and ChromaDB client"""
    global _embedding_model, _chroma_client
    
    try:
        # Load embedding model
        logger.info("📦 Loading embedding model...")
        _embedding_model = SentenceTransformer('all-MiniLM-L6-v2')
        logger.info("✅ Embedding model loaded")
        
        # Initialize ChromaDB
        logger.info("🗄️  Initializing ChromaDB...")
        _chroma_client = chromadb.PersistentClient(
            path=settings.chroma_path,
            settings=ChromaSettings(anonymized_telemetry=False)
        )
        logger.info("✅ ChromaDB initialized")
        
    except Exception as e:
        logger.error(f"❌ Failed to initialize RAG service: {e}")
        raise

def get_tenant_collection(tenant_id: str):
    """Get or create ChromaDB collection for a tenant"""
    if _chroma_client is None:
        raise RuntimeError("ChromaDB not initialized")
    
    collection_name = f"rootcrush_tenant_{tenant_id}"
    return _chroma_client.get_or_create_collection(
        name=collection_name,
        metadata={"tenant_id": tenant_id}
    )

def embed_and_store_incidents(incidents: List[Dict[str, Any]], tenant_id: str) -> int:
    """
    Embed incidents and store in ChromaDB
    Returns: Number of newly added incidents
    """
    if _embedding_model is None:
        raise RuntimeError("Embedding model not initialized")
    
    if not incidents:
        return 0
    
    collection = get_tenant_collection(tenant_id)
    
    # Check which incidents already exist
    existing_ids = set()
    try:
        existing = collection.get()
        existing_ids = set(existing["ids"])
    except:
        # Collection might be empty
        pass
    
    new_incidents = []
    embeddings = []
    documents = []
    metadatas = []
    ids = []
    
    for incident in incidents:
        incident_id = incident["id"]
        
        # Skip if already exists
        if incident_id in existing_ids:
            continue
        
        # Prepare text for embedding
        text_to_embed = f"{incident['error_text']} {incident['root_cause']}"
        
        # Create embedding
        embedding = _embedding_model.encode(text_to_embed).tolist()
        
        # Prepare metadata
        metadata = {
            "incident_id": incident_id,
            "root_cause": incident["root_cause"],
            "fix": incident["fix"],
            "tenant_id": tenant_id
        }
        
        # Add to batch
        new_incidents.append(incident)
        embeddings.append(embedding)
        documents.append(text_to_embed)
        metadatas.append(metadata)
        ids.append(incident_id)
    
    # Add batch to ChromaDB
    if new_incidents:
        collection.add(
            embeddings=embeddings,
            documents=documents,
            metadatas=metadatas,
            ids=ids
        )
        logger.info(f"📥 Added {len(new_incidents)} new incidents to ChromaDB for tenant {tenant_id}")
    
    return len(new_incidents)

def find_similar_incidents(error_text: str, tenant_id: str, top_k: int = 5) -> List[Dict[str, Any]]:
    """
    Find similar past incidents using vector search
    Returns: List of similar incidents with similarity scores
    """
    if _embedding_model is None:
        raise RuntimeError("Embedding model not initialized")
    
    collection = get_tenant_collection(tenant_id)
    
    # Check if collection has any documents
    try:
        count = collection.count()
        if count <= 0:
            return []
    except:
        return []
    
    # Embed the query
    query_embedding = _embedding_model.encode(error_text).tolist()
    
    # Query ChromaDB
    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=min(top_k, count),
        include=["documents", "metadatas", "distances"]
    )
    
    # Format results
    similar_incidents = []
    if results["ids"] and len(results["ids"][0]) > 0:
        for i in range(len(results["ids"][0])):
            incident_id = results["ids"][0][i]
            distance = results["distances"][0][i]
            metadata = results["metadatas"][0][i]
            
            # Convert distance to similarity score (0-100%)
            similarity_score = max(0, min(100, (1 - distance) * 100))
            
            similar_incidents.append({
                "incident_id": incident_id,
                "root_cause": metadata.get("root_cause", "Unknown"),
                "fix": metadata.get("fix", "No fix recorded"),
                "similarity_score": round(similarity_score, 2)
            })
    
    # Sort by similarity score (highest first)
    similar_incidents.sort(key=lambda x: x["similarity_score"], reverse=True)
    
    return similar_incidents

def reindex_incident(incident_id: str, tenant_id: str, error_text: str, root_cause: str, fix: str):
    """
    Reindex a single resolved incident (for self-learning)
    """
    if not _embedding_model:
        raise RuntimeError("Embedding model not initialized")
    
    collection = get_tenant_collection(tenant_id)
    
    # Check if already exists
    try:
        existing = collection.get(ids=[incident_id])
        if existing["ids"]:
            # Update existing
            text_to_embed = f"{error_text} {root_cause}"
            embedding = _embedding_model.encode(text_to_embed).tolist()
            
            collection.update(
                ids=[incident_id],
                embeddings=[embedding],
                documents=[text_to_embed],
                metadatas=[{
                    "incident_id": incident_id,
                    "root_cause": root_cause,
                    "fix": fix,
                    "tenant_id": tenant_id
                }]
            )
            logger.info(f"🔄 Updated incident {incident_id} in ChromaDB")
            return
    except:
        pass
    
    # Add new
    embed_and_store_incidents([{
        "id": incident_id,
        "error_text": error_text,
        "root_cause": root_cause,
        "fix": fix
    }], tenant_id)
    logger.info(f" Reindexed incident {incident_id} in ChromaDB")
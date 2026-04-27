from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from contextlib import asynccontextmanager
from dotenv import load_dotenv

# Load .env first before anything else
load_dotenv()

from routers import analyze
from config.settings import settings


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup and shutdown events"""
    
    # ── Startup ──
    print("🚀 Starting RootCrush AI Service...")
    print(f"🤖 LLM Provider : Groq")
    print(f"📦 Model        : {settings.groq_model}")
    print(f"🗄️  ChromaDB     : {settings.chroma_path}")
    
    from services.rag_service import initialize_rag_service
    from services.db_service import initialize_db
    
    try:
        # Connect to MongoDB
        initialize_db()
        print("✅ MongoDB connected")
        
        # Load embedding model + ChromaDB
        initialize_rag_service()
        print("✅ RAG Service ready")
        
        # Validate Groq API key exists
        if not settings.groq_api_key:
            print("⚠️  WARNING: GROQ_API_KEY not set in .env file!")
            print("   Get your free key at: https://console.groq.com")
        else:
            print("✅ Groq API key loaded")
        
        print("✅ RootCrush AI Service is ready!\n")
        
    except Exception as e:
        print(f"❌ Startup failed: {e}")
        raise
    
    yield
    
    # ── Shutdown ──
    print("👋 Shutting down RootCrush AI Service...")


# Create app
app = FastAPI(
    title="RootCrush AI Service",
    description="AI-powered root cause analysis using Groq + RAG",
    version="1.0.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",   # React frontend
        "http://localhost:5000",   # Node backend
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(analyze.router, prefix="/api", tags=["Analysis"])


# Health check
@app.get("/health")
async def health():
    return {
        "status"  : "healthy",
        "service" : "rootcrush-ai",
        "provider": "groq",
        "model"   : settings.groq_model,
    }


@app.get("/")
async def root():
    return {
        "message": "RootCrush AI Service",
        "docs"   : "/docs",
        "health" : "/health"
    }


if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=settings.port,
        reload=True
    )
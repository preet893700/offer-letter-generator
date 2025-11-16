from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import template_router, offer_router
from app.db.mongodb import connect_db, close_db

app = FastAPI(
    title="HEKAOS Offer Letter Engine API",
    description="Backend API for HEKAOS Offer Letter Engine - Where Cutting-Edge Tech Awakens Ancient Lore",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database lifecycle
@app.on_event("startup")
async def startup_event():
    await connect_db()

@app.on_event("shutdown")
async def shutdown_event():
    await close_db()

# Include routers
app.include_router(template_router.router, prefix="/templates", tags=["Templates"])
app.include_router(offer_router.router, prefix="/offers", tags=["Offers"])

@app.get("/")
async def root():
    return {
        "message": "HEKAOS Offer Letter Engine API",
        "tagline": "Where Cutting-Edge Tech Awakens Ancient Lore",
        "status": "running",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "HEKAOS Offer Letter Engine"}
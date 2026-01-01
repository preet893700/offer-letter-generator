from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import offer_router, design_template_router, offer_type_router, chatbot_router
from app.db.mongodb import connect_db, close_db

app = FastAPI(
    title="HEKAOS Offer Letter Engine API",
    description="Backend API for HEKAOS Offer Letter Engine - Where Cutting-Edge Tech Awakens Ancient Lore",
    version="2.0.0"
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
app.include_router(design_template_router.router, prefix="/templates/design", tags=["Design Templates"])
app.include_router(offer_type_router.router, prefix="/templates/offertypes", tags=["Offer Types"])
app.include_router(offer_router.router, prefix="/offers", tags=["Offers"])
app.include_router(chatbot_router.router, prefix="/chatbot", tags=["Chatbot"])

@app.get("/")
async def root():
    return {
        "message": "HEKAOS Offer Letter Engine API v2.0",
        "tagline": "Where Cutting-Edge Tech Awakens Ancient Lore",
        "status": "running",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "HEKAOS Offer Letter Engine"}
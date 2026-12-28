from fastapi import FastAPI

# Create FastAPI application
app = FastAPI(title="ErgoGuard-AI")

# Home route
@app.get("/")
def home():
    return {
        "message": "Welcome to ErgoGuard-AI Backend!"
    }

# Health check route
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "project": "ErgoGuard-AI"
    }
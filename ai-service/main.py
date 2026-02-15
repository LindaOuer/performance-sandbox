from fastapi import FastAPI, Request
import time
import random

app = FastAPI()

# FIX: Load model once at startup instead of on every request
heavy_model = None

def load_heavy_model():
    """Simulates loading a heavy AI model"""
    print("Loading heavy model...")
    time.sleep(2)  # Simulate 2 seconds of loading time
    print("Model loaded.")
    return "Heavy Model Instance"

@app.on_event("startup")
async def startup_event():
    """Load model when the application starts"""
    global heavy_model
    heavy_model = load_heavy_model()

@app.post("/analyze")
async def analyze_data(request: Request):
    # FIX: Reuse the pre-loaded model instead of loading it again
    data = await request.json()
    
    # Simulate processing
    result = {
        "analysis": f"Processed {len(str(data))} bytes with {heavy_model}",
        "score": random.random(),
        "sentiment": random.choice(["Positive", "Negative", "Neutral"])
    }
    
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

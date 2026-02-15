from fastapi import FastAPI, Request
import time
import random

app = FastAPI()

# INTENTIONAL PERFORMANCE BOTTLENECK: 
# The "model" should be loaded once at startup, but here we will 
# simulate loading it inside the route handler for every single request.

def load_heavy_model():
    """Simulates loading a heavy AI model"""
    print("Loading heavy model...")
    time.sleep(2) # Simulate 2 seconds of loading time
    print("Model loaded.")
    return "Heavy Model Instance"

@app.post("/analyze")
async def analyze_data(request: Request):
    # Intentional Error: Re-loading the model on every request
    model = load_heavy_model()
    
    data = await request.json()
    
    # Simulate processing
    result = {
        "analysis": f"Processed {len(str(data))} bytes with {model}",
        "score": random.random(),
        "sentiment": random.choice(["Positive", "Negative", "Neutral"])
    }
    
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

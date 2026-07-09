from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
import cv2
import numpy as np
import io
import random
from PIL import Image

app = FastAPI()

# Lets your frontend talk to your backend without crashing, bro
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load up your custom AI brain
model = YOLO("best.pt")

# ROUTE 1: The AI Bug Scanner
@app.post("/detect")
async def detect_bugs(file: UploadFile = File(...)):
    contents = await file.read()
    image = Image.open(io.BytesIO(contents))
    img_cv = cv2.cvtColor(np.array(image), cv2.COLOR_RGB2BGR)
    
    # We are dropping the confidence to 25%, and telling it to allow boxes to overlap a bit more
    results = model(img_cv, conf=0.40, iou=0.45)
    bug_count = len(results[0].boxes) # Counts the boxes the AI drew
    
    return {"bugs_detected": bug_count}

# ROUTE 2: The Simulated Moisture Sensor (The Quant Flex)
@app.get("/moisture")
async def get_moisture():
    # Faking a live factory sensor feed here, dude
    ambient_humidity = random.uniform(40.0, 85.0) 
    threat = "CRITICAL" if ambient_humidity > 65.0 else "SAFE"
    
    return {
        "humidity": round(ambient_humidity, 1),
        "status": threat
    }
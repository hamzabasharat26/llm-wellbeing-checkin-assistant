import os
import json
import re
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import google.generativeai as genai
from pydantic import BaseModel
import models, database

app = FastAPI(title="Qalbix API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=database.engine)

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-1.5-pro')

def clean_json_string(raw_response: str) -> str:
    cleaned = re.sub(r"```json\s*", "", raw_response)
    cleaned = re.sub(r"```\s*", "", cleaned)
    return cleaned.strip()

class CheckInRequest(BaseModel):
    user_id: int = 1
    input_type: str 
    mood: str | None = None
    stress_level: int | None = None
    text_input: str | None = None

@app.post("/api/checkin")
def create_checkin(request: CheckInRequest, db: Session = Depends(database.get_db)):
    if request.input_type == "text" and request.text_input:
        prompt = f"""
        Act as a compassionate Islamic behavioral coach. Analyze the following text and infer the user's mood (Calm, Stressed, Sad, Angry).
        Respond strictly in JSON format with no markdown wrappers.
        JSON Format: {{ "detected_mood": "Mood", "emotion_analysis": "Brief acknowledgment", "quran_verse": "Authentic verse", "hadith_text": "Authentic hadith", "actionable_tip": "Practical step" }}
        Text: '{request.text_input}'
        """
        response = model.generate_content(prompt)
        try:
            guidance = json.loads(clean_json_string(response.text))
            mood = guidance.get("detected_mood", "Calm")
        except json.JSONDecodeError:
            raise HTTPException(status_code=500, detail="Failed to parse AI response")
        
        check_in = models.CheckIn(
            user_id=request.user_id,
            mood=mood,
            inferred_from_text=True,
            user_input=request.text_input,
            guidance_received=json.dumps(guidance)
        )
    else:
        prompt = f"""
        Act as a compassionate Islamic behavioral coach. The user is feeling {request.mood} with a stress level of {request.stress_level}/10.
        Respond strictly in JSON format with no markdown wrappers.
        JSON Format: {{ "detected_mood": "{request.mood}", "emotion_analysis": "Brief acknowledgment", "quran_verse": "Authentic verse", "hadith_text": "Authentic hadith", "actionable_tip": "Practical step" }}
        """
        response = model.generate_content(prompt)
        try:
            guidance = json.loads(clean_json_string(response.text))
        except json.JSONDecodeError:
            raise HTTPException(status_code=500, detail="Failed to parse AI response")
            
        check_in = models.CheckIn(
            user_id=request.user_id,
            mood=request.mood,
            inferred_from_text=False,
            user_input=f"Level {request.stress_level}",
            guidance_received=json.dumps(guidance)
        )
    
    db.add(check_in)
    db.commit()
    return guidance

@app.get("/api/dashboard/{user_id}")
def get_dashboard(user_id: int, db: Session = Depends(database.get_db)):
    logs = db.query(models.HabitLog).filter(models.HabitLog.user_id == user_id).order_by(models.HabitLog.id.desc()).limit(3).all()
    
    adaptive_mode = "standard"
    if len(logs) == 3 and all(log.daily_grade == 'C' for log in logs):
        adaptive_mode = "simplified"
        
    return {"logs": logs, "adaptive_mode": adaptive_mode}

@app.delete("/api/reset/{user_id}")
def reset_data(user_id: int, db: Session = Depends(database.get_db)):
    db.query(models.CheckIn).filter(models.CheckIn.user_id == user_id).delete()
    db.query(models.HabitLog).filter(models.HabitLog.user_id == user_id).delete()
    db.commit()
    return {"status": "success"}

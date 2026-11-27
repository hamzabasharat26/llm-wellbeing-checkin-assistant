from sqlalchemy import Column, Integer, String, Boolean, DateTime, Float
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class CheckIn(Base):
    __tablename__ = "check_ins"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    mood = Column(String)
    inferred_from_text = Column(Boolean, default=False)
    user_input = Column(String, nullable=True)
    guidance_received = Column(String) 
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

class HabitLog(Base):
    __tablename__ = "habit_logs"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    date = Column(String, index=True) 
    salah = Column(Boolean, default=False)
    quran = Column(Boolean, default=False)
    dhikr = Column(Boolean, default=False)
    reflection = Column(Boolean, default=False)
    daily_score = Column(Float, default=0.0)
    daily_grade = Column(String, default="C")

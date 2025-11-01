from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from app.db import Base  # Import Base from db.py

class Art(Base):
    __tablename__ = "arts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    style = Column(String)
    image_url = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

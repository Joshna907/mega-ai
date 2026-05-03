from sqlalchemy import Column, Integer, Float, DateTime, String
from sqlalchemy.sql import func
from .database import Base

class DetectionResult(Base):
    __tablename__ = "detections"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    # ROI: x, y, width, height
    x = Column(Float)
    y = Column(Float)
    w = Column(Float)
    h = Column(Float)
    confidence = Column(Float)
    # Metadata for frame identification
    frame_id = Column(String, index=True)

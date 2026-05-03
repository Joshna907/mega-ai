from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any
import json
import asyncio
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from .database import get_db, engine, Base
from .models import DetectionResult
from .vision import get_detector
from .config import settings

import logging

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Mega AI Face Detection API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ConnectionManager:
    def __init__(self):
        self.video_connections: List[WebSocket] = []
        self.roi_connections: List[WebSocket] = []

    async def connect_video(self, websocket: WebSocket):
        await websocket.accept()
        self.video_connections.append(websocket)

    def disconnect_video(self, websocket: WebSocket):
        self.video_connections.remove(websocket)

    async def connect_roi(self, websocket: WebSocket):
        await websocket.accept()
        self.roi_connections.append(websocket)

    def disconnect_roi(self, websocket: WebSocket):
        self.roi_connections.remove(websocket)

    async def broadcast_video(self, message: bytes):
        for connection in self.video_connections:
            try:
                await connection.send_bytes(message)
            except Exception:
                continue

    async def broadcast_roi(self, message: str):
        for connection in self.roi_connections:
            try:
                await connection.send_text(message)
            except Exception:
                continue

manager = ConnectionManager()

@app.on_event("startup")
async def startup():
    # Create tables
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    # Trigger model download/load
    get_detector()

@app.websocket("/ws/input")
async def websocket_input(websocket: WebSocket, db: AsyncSession = Depends(get_db)):
    await websocket.accept()
    logger.info("New input stream connection established")
    detector = get_detector()
    try:
        while True:
            try:
                data = await websocket.receive_bytes()
                processed_bytes, roi = detector.detect(data)
                
                if roi:
                    new_detection = DetectionResult(
                        x=roi["x"],
                        y=roi["y"],
                        w=roi["w"],
                        h=roi["h"],
                        confidence=roi["confidence"],
                        frame_id="live"
                    )
                    db.add(new_detection)
                    await db.commit()
                    
                    await manager.broadcast_roi(json.dumps({"type": "roi", "data": roi}))
                
                await manager.broadcast_video(processed_bytes)
            except Exception as e:
                logger.error(f"Error processing frame: {e}")
                continue
            
    except WebSocketDisconnect:
        logger.info("Input stream disconnected")
    except Exception as e:
        logger.error(f"Unexpected WebSocket error: {e}")

@app.websocket("/ws/video")
async def websocket_video(websocket: WebSocket):
    await manager.connect_video(websocket)
    try:
        while True:
            await asyncio.sleep(1)
    except WebSocketDisconnect:
        manager.disconnect_video(websocket)

@app.websocket("/ws/roi")
async def websocket_roi(websocket: WebSocket):
    await manager.connect_roi(websocket)
    try:
        while True:
            await asyncio.sleep(1)
    except WebSocketDisconnect:
        manager.disconnect_roi(websocket)

@app.get("/detections", response_model=List[Dict[str, Any]])
async def get_detections(limit: int = 10, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(DetectionResult).order_by(DetectionResult.timestamp.desc()).limit(limit))
    detections = result.scalars().all()
    return [
        {
            "id": d.id,
            "timestamp": d.timestamp,
            "x": d.x,
            "y": d.y,
            "w": d.w,
            "h": d.h,
            "confidence": d.confidence
        } for d in detections
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

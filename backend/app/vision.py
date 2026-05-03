import onnxruntime as ort
import numpy as np
from PIL import Image, ImageDraw
import io
import httpx
import os
from pathlib import Path

import logging

# Set up logging
logger = logging.getLogger(__name__)

MODEL_URL = "https://github.com/Linzaer/Ultra-Light-Fast-Generic-Face-Detector-1MB/raw/master/models/onnx/version-RFB-320.onnx"
TIMEOUT = 60.0

class FaceDetector:
    def __init__(self, model_path: str):
        self.model_path = Path(model_path)
        self.session = None
        self._ensure_model_exists()
        self._load_model()

    def _ensure_model_exists(self):
        if not self.model_path.exists():
            self.model_path.parent.mkdir(parents=True, exist_ok=True)
            logger.info(f"Downloading model from {MODEL_URL}...")
            with httpx.Client(follow_redirects=True) as client:
                response = client.get(MODEL_URL, timeout=TIMEOUT)
                response.raise_for_status()
                self.model_path.write_bytes(response.content)
            logger.info("Model downloaded successfully.")

    def _load_model(self):
        self.session = ort.InferenceSession(str(self.model_path))
        self.input_name = self.session.get_inputs()[0].name

    def preprocess(self, image: Image.Image):
        # Resize to 320x240 for RFB-320
        img = image.resize((320, 240))
        img_data = np.array(img).astype('float32')
        # Normalize
        img_data = (img_data - 127.0) / 128.0
        img_data = np.transpose(img_data, (2, 0, 1))
        img_data = np.expand_dims(img_data, axis=0)
        return img_data

    def detect(self, image_bytes: bytes):
        try:
            image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
            w, h = image.size
            
            input_data = self.preprocess(image)
            confidences, boxes = self.session.run(None, {self.input_name: input_data})
            
            conf = confidences[0, :, 1]
            best_idx = np.argmax(conf)
            
            roi = None
            if conf[best_idx] > 0.7:  # Confidence threshold
                box = boxes[0, best_idx, :]
                x1, y1, x2, y2 = box
                
                left = max(0, x1 * w)
                top = max(0, y1 * h)
                right = min(w, x2 * w)
                bottom = min(h, y2 * h)
                
                roi = {
                    "x": float(left),
                    "y": float(top),
                    "w": float(right - left),
                    "h": float(bottom - top),
                    "confidence": float(conf[best_idx])
                }
                
                # Draw ROI on image
                draw = ImageDraw.Draw(image)
                # Drawing a high-visibility neon rectangle for the premium look
                draw.rectangle([left, top, right, bottom], outline="#00f3ff", width=4)

            # Convert back to bytes
            img_io = io.BytesIO()
            image.save(img_io, format="JPEG", quality=85)
            return img_io.getvalue(), roi
            
        except Exception as e:
            logger.error(f"Vision Processing Error: {e}")
            return image_bytes, None # Return original frame if processing fails

detector = None

def get_detector():
    global detector
    if detector is None:
        from .config import settings
        detector = FaceDetector(settings.MODEL_PATH)
    return detector

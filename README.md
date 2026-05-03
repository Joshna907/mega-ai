# Mega AI - Real-Time Face Detection Video Streaming System

## Overview

Mega AI is a real-time, containerized AI inference system designed to detect human faces from a live video feed. It utilizes WebSockets to stream binary frame data to a Python FastAPI backend, processes the frames using a lightweight ONNX model (without relying on OpenCV), and returns both the processed video stream and minimal axis-aligned bounding box (ROI) telemetry. All inference data is persisted in a PostgreSQL database.

This project was built to satisfy the DevMesh **Real-Time Face Detection Video Streaming System** assignment requirements.

## Architecture & Features

*   **Frontend**: React.js / Vite - A responsive, glassmorphic dashboard displaying real-time system metrics, the raw source feed, and the AI-processed output stream.
*   **Backend**: Python / FastAPI - An asynchronous REST and WebSocket server.
*   **AI Engine**: ONNX Runtime - Evaluates a pre-trained face detection model (`version-RFB-320.onnx`). Bounding box logic and drawing are implemented natively using NumPy and Pillow, strictly avoiding OpenCV.
*   **Database**: PostgreSQL - Persists all Region of Interest (ROI) coordinates and confidence scores along with timestamps.
*   **Containerization**: Docker & Docker Compose - Fully containerized multi-service architecture for "one-click" deployments.

### Strict Requirement Compliance
*   **3 Distinct Endpoints**:
    1.  `ws://localhost:8000/ws/input`: Receives the raw binary video feed from the client.
    2.  `ws://localhost:8000/ws/video`: Serves the processed binary video feed (with ROI drawn) back to the client.
    3.  `ws://localhost:8000/ws/roi`: Serves the raw ROI coordinates as JSON telemetry.
*   **No OpenCV**: Image manipulation and ROI drawing are strictly handled via `PIL.ImageDraw`.
*   **Database Storage**: PostgreSQL is used to store history.
*   **Testing**: Basic Pytest suite included in `backend/tests/`.

## 🚀 5-Minute Quick Start

### Prerequisites
*   Docker & Docker Compose installed.
*   A webcam.

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd mega-ai
```

### 2. Launch the Infrastructure
```bash
docker-compose up --build
```
*Note: This will spin up the `frontend`, `backend`, and `db` (PostgreSQL) containers. The backend container will automatically download the ONNX model on first boot if it isn't cached.*

### 3. Access the Dashboard
Open your web browser and navigate to:
👉 **http://localhost:5173**

*(Ensure you grant camera permissions when prompted by your browser)*

## API Design & Contracts

### WebSocket Endpoints

| Endpoint | Direction | Payload | Description |
| :--- | :--- | :--- | :--- |
| `/ws/input` | Client ➡️ Server | Binary (JPEG) | Raw webcam frames sent at ~150ms intervals. |
| `/ws/video` | Server ➡️ Client | Binary (JPEG) | Processed frames with the ROI rectangle drawn. |
| `/ws/roi` | Server ➡️ Client | JSON | Detected bounding box: `{"type": "roi", "data": {"x": int, "y": int, "w": int, "h": int, "confidence": float}}` |

### REST Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/detections?limit=10` | Returns a JSON array of the most recent database entries. |

## Separation of Concerns

*   `backend/app/main.py`: Route definitions and WebSocket connection managers.
*   `backend/app/vision.py`: AI inference, tensor processing, and Pillow drawing logic.
*   `backend/app/database.py`: SQLAlchemy async session setup.
*   `backend/app/models.py`: Database schema definitions.

## Testing
To run the test suite, execute the following within the backend container or a local python environment:
```bash
pytest backend/tests/
```

## AI Attestation & Collaboration
In accordance with the DevMesh guidelines, this project utilized **Antigravity (Google DeepMind)** as an AI coding assistant.
*   **Infrastructure**: AI was used to generate Dockerfile configurations and the multi-stage Docker Compose setup.
*   **Vision Engine**: AI assisted in implementing the ONNX inference pipeline and translating UltraFace-320 tensor outputs into pixel coordinates without using OpenCV.
*   **UI/UX**: AI contributed to the React bento-grid layout, glassmorphic styling (Vanilla CSS), and real-time WebSocket state management.
*   **Documentation**: AI helped generate the architecture diagram and the technical summary.

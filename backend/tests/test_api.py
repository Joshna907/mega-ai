import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_read_main():
    response = client.get("/detections")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_websocket_endpoints_exist():
    # A basic test to verify that the WebSocket endpoints reject regular HTTP requests
    # with the correct 403 or 400 status (which confirms the route exists)
    
    response = client.get("/ws/input")
    assert response.status_code in [400, 403]
    
    response = client.get("/ws/video")
    assert response.status_code in [400, 403]
    
    response = client.get("/ws/roi")
    assert response.status_code in [400, 403]

from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql+asyncpg://user:password@db:5432/face_detection"
    MODEL_PATH: str = "app/assets/version-RFB-320.onnx"
    SECRET_KEY: str = "supersecretkey"
    
    class Config:
        env_file = ".env"

settings = Settings()

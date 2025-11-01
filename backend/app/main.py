from fastapi import FastAPI
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware
from app.routers import generate_router, gallery_router
from fastapi.staticfiles import StaticFiles
import os

load_dotenv()
print("Loaded API key:", os.getenv("OPENAI_API_KEY"))


app = FastAPI()

# ✅ Allow frontend to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Include your routers
app.include_router(generate_router.router, prefix="/generate", tags=["generate"])
app.include_router(gallery_router.router, prefix="/gallery", tags=["gallery"])

app.mount("/", StaticFiles(directory=".", html=True), name="static")


@app.get("/")
def root():
    return {"message": "Backend is running!"}



from fastapi import APIRouter
from app.crud import get_gallery

router = APIRouter(prefix="/gallery", tags=["Gallery"])

@router.get("/")
def get_all_images():
    return get_gallery()

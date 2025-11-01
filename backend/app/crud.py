# app/crud.py
from datetime import datetime
from app.models import Art

images_db = []  # temporary in-memory database

def save_image(title: str, style: str, image_url: str):
    art = Art(
        id=len(images_db) + 1,
        title=title,
        style=style,
        image_url=image_url,
        created_at=datetime.now()
    )
    images_db.append(art)
    return art

def get_gallery():
    return images_db

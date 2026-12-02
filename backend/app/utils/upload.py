import os
import shutil
import uuid
from fastapi import HTTPException, Request, UploadFile

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
UPLOAD_DIR = "static/uploads"


def save_uploaded_image(file: UploadFile, request: Request) -> dict:
    ext = os.path.splitext(file.filename or "")[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Format file harus gambar (.jpg, .jpeg, .png, atau .webp).",
        )

    os.makedirs(UPLOAD_DIR, exist_ok=True)
    unique_name = f"{uuid.uuid4()}{ext}"
    file_path = os.path.join(UPLOAD_DIR, unique_name)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    base_url = str(request.base_url).rstrip("/")
    return {
        "filename": unique_name,
        "url": f"{base_url}/{UPLOAD_DIR}/{unique_name}",
    }
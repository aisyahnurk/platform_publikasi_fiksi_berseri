import os
from pathlib import Path

BASE_UPLOAD_DIR = Path(__file__).resolve().parent.parent.parent / "static" / "uploads"


def delete_upload_file_by_url(file_url: str | None) -> None:
    if not file_url or "/static/uploads/" not in file_url:
        return

    raw_name = file_url.split("/static/uploads/", 1)[-1].split("?", 1)[0]
    filename = os.path.basename(raw_name)
    if not filename:
        return

    target_path = BASE_UPLOAD_DIR / filename
    if target_path.is_file():
        target_path.unlink()
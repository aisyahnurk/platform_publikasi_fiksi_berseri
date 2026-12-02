import os


def delete_upload_file_by_url(file_url: str | None) -> None:
    if not file_url or "/static/uploads/" not in file_url:
        return
    filename = file_url.split("/static/uploads/")[-1]
    target_path = os.path.join("static", "uploads", filename)
    if os.path.isfile(target_path):
        os.remove(target_path)
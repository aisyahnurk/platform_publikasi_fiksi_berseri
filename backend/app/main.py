import json
import os
from pathlib import Path
from typing import List

from fastapi import Depends, FastAPI, File, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordRequestForm
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from sqlalchemy.orm import Session

from app.api import auth
from app.core.database import Base, engine, get_db
from app.models import models
from app.schemas import schemas
from app.utils.upload import save_uploaded_image

BASE_DIR = Path(__file__).resolve().parent
BACKEND_DIR = BASE_DIR.parent
STATIC_DIR = BACKEND_DIR / "static"
UPLOADS_DIR = STATIC_DIR / "uploads"
TEMPLATES_DIR = BASE_DIR / "templates"

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="API Platform Web Novel & AU Chat")
templates = Jinja2Templates(directory=str(TEMPLATES_DIR))

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

os.makedirs(UPLOADS_DIR, exist_ok=True)
app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


def parse_chat_content(raw_chat):
    if not raw_chat:
        return []
    if isinstance(raw_chat, str):
        try:
            parsed = json.loads(raw_chat)
            return parsed if isinstance(parsed, list) else []
        except json.JSONDecodeError:
            return []
    return raw_chat if isinstance(raw_chat, list) else []


def build_chapter_response(chapter: models.Chapter, include_characters: bool = False):
    base_data = {
        "id": chapter.id,
        "story_id": chapter.story_id,
        "chapter_number": chapter.chapter_number,
        "title": chapter.title,
        "format_type": chapter.format_type,
        "narrative_content": chapter.narrative_content,
        "chat_content": parse_chat_content(chapter.chat_content),
        "is_published": chapter.is_published,
        "votes_count": len(chapter.votes or []),
        "comments_count": len(chapter.comments or []),
        "created_at": chapter.created_at,
    }
    if include_characters:
        base_data["characters"] = chapter.story.characters if chapter.story else []
    return base_data


@app.get("/")
def root():
    return {"message": "Backend Platform Novel & AU siap digunakan!"}


# ==================== UI VIEWS ====================
@app.get("/ui")
def ui_home(
    request: Request,
    search: str = None,
    genre: str = None,
    db: Session = Depends(get_db),
):
    query = db.query(models.Story)
    if search:
        query = query.filter(models.Story.title.ilike(f"%{search}%"))
    if genre:
        query = query.filter(models.Story.genre.ilike(f"%{genre}%"))

    stories = query.order_by(models.Story.created_at.desc()).all()
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={
            "stories": stories,
            "search": search or "",
            "genre": genre or "",
            "total_stories": db.query(models.Story).count(),
            "total_chapters": db.query(models.Chapter).count(),
            "total_users": db.query(models.User).count(),
        },
    )


@app.get("/ui/stories/{story_id}")
def ui_story_detail(request: Request, story_id: int, db: Session = Depends(get_db)):
    story = db.query(models.Story).filter(models.Story.id == story_id).first()
    if not story:
        raise HTTPException(status_code=404, detail="Cerita tidak ditemukan.")

    chapters = (
        db.query(models.Chapter)
        .filter(models.Chapter.story_id == story_id)
        .order_by(models.Chapter.chapter_number)
        .all()
    )
    return templates.TemplateResponse(
        request=request,
        name="story_detail.html",
        context={"story": story, "chapters": chapters},
    )


@app.get("/ui/chapters/{chapter_id}")
def ui_read_chapter(request: Request, chapter_id: int, db: Session = Depends(get_db)):
    chapter = db.query(models.Chapter).filter(models.Chapter.id == chapter_id).first()
    if not chapter:
        raise HTTPException(status_code=404, detail="Bab tidak ditemukan.")

    chapter_data = {
        "id": chapter.id,
        "story_id": chapter.story_id,
        "chapter_number": chapter.chapter_number,
        "title": chapter.title,
        "format_type": chapter.format_type,
        "narrative_content": chapter.narrative_content,
        "chat_content": parse_chat_content(chapter.chat_content),
        "story": chapter.story,
    }
    return templates.TemplateResponse(
        request=request,
        name="reader.html",
        context={"chapter": chapter_data},
    )


# ==================== 1. AUTH ====================
@app.post("/auth/register", response_model=schemas.UserResponse)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    existing = (
        db.query(models.User)
        .filter(
            (models.User.email == user.email) | (models.User.username == user.username)
        )
        .first()
    )
    if existing:
        raise HTTPException(status_code=400, detail="Username atau email sudah terdaftar.")

    new_user = models.User(
        username=user.username,
        email=user.email,
        password_hash=auth.hash_password(user.password),
        bio=user.bio,
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@app.post("/auth/login", response_model=schemas.Token)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)
):
    user = (
        db.query(models.User)
        .filter(models.User.username == form_data.username)
        .first()
    )
    if not user or not auth.verify_password(form_data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Username atau password salah.")

    access_token = auth.create_access_token(data={"sub": str(user.id)})
    return {"access_token": access_token, "token_type": "bearer"}


# ==================== 2. UPLOAD GAMBAR ====================
@app.post("/upload/image")
def upload_image(request: Request, file: UploadFile = File(...)):
    return save_uploaded_image(file=file, request=request)


# ==================== 3. STORIES ====================
@app.post("/stories", response_model=schemas.StoryResponse)
def create_story(
    story: schemas.StoryCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    new_story = models.Story(**story.model_dump(), author_id=current_user.id)
    db.add(new_story)
    db.commit()
    db.refresh(new_story)
    return new_story


@app.get("/stories", response_model=List[schemas.StoryResponse])
def get_all_stories(
    genre: str = None, search: str = None, db: Session = Depends(get_db)
):
    query = db.query(models.Story)
    if genre:
        query = query.filter(models.Story.genre.ilike(f"%{genre}%"))
    if search:
        query = query.filter(models.Story.title.ilike(f"%{search}%"))
    return query.all()


@app.get("/stories/{story_id}", response_model=schemas.StoryResponse)
def get_story_detail(story_id: int, db: Session = Depends(get_db)):
    story = db.query(models.Story).filter(models.Story.id == story_id).first()
    if not story:
        raise HTTPException(status_code=404, detail="Cerita tidak ditemukan.")
    return story


@app.put("/stories/{story_id}", response_model=schemas.StoryResponse)
def update_story(
    story_id: int,
    story_update: schemas.StoryUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    story = db.query(models.Story).filter(models.Story.id == story_id).first()
    if not story:
        raise HTTPException(status_code=404, detail="Cerita tidak ditemukan.")
    if story.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Kamu tidak berhak mengedit cerita ini.")

    for key, value in story_update.model_dump(exclude_unset=True).items():
        setattr(story, key, value)

    db.commit()
    db.refresh(story)
    return story


@app.delete("/stories/{story_id}")
def delete_story(
    story_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    story = db.query(models.Story).filter(models.Story.id == story_id).first()
    if not story:
        raise HTTPException(status_code=404, detail="Cerita tidak ditemukan.")
    if story.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Kamu tidak berhak menghapus cerita ini.")

    db.delete(story)
    db.commit()
    return {"message": "Cerita berhasil dihapus."}


# ==================== 4. CHARACTERS (AU CHAT) ====================
@app.post("/stories/{story_id}/characters", response_model=schemas.CharacterResponse)
def add_character(
    story_id: int,
    character: schemas.CharacterCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    story = db.query(models.Story).filter(models.Story.id == story_id).first()
    if not story or story.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Kamu tidak berhak mengubah cerita ini.")

    new_char = models.StoryCharacter(**character.model_dump(), story_id=story_id)
    db.add(new_char)
    db.commit()
    db.refresh(new_char)
    return new_char


# ==================== 5. CHAPTERS (WATTPAD & AU CHAT) ====================
@app.post("/stories/{story_id}/chapters", response_model=schemas.ChapterResponse)
def create_chapter(
    story_id: int,
    chapter: schemas.ChapterCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    story = db.query(models.Story).filter(models.Story.id == story_id).first()
    if not story or story.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Kamu tidak berhak menambah bab di cerita ini.")

    new_chapter = models.Chapter(**chapter.model_dump(), story_id=story_id)
    db.add(new_chapter)
    db.commit()
    db.refresh(new_chapter)
    return build_chapter_response(new_chapter)


@app.get("/stories/{story_id}/chapters", response_model=List[schemas.ChapterResponse])
def get_chapters_by_story(story_id: int, db: Session = Depends(get_db)):
    chapters = (
        db.query(models.Chapter)
        .filter(models.Chapter.story_id == story_id)
        .order_by(models.Chapter.chapter_number)
        .all()
    )
    return [build_chapter_response(ch) for ch in chapters]


@app.get("/chapters/{chapter_id}", response_model=schemas.ChapterDetailResponse)
def read_chapter(chapter_id: int, db: Session = Depends(get_db)):
    chapter = db.query(models.Chapter).filter(models.Chapter.id == chapter_id).first()
    if not chapter:
        raise HTTPException(status_code=404, detail="Bab tidak ditemukan.")
    return build_chapter_response(chapter, include_characters=True)


@app.put("/chapters/{chapter_id}", response_model=schemas.ChapterResponse)
def update_chapter(
    chapter_id: int,
    chapter_update: schemas.ChapterUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    chapter = db.query(models.Chapter).filter(models.Chapter.id == chapter_id).first()
    if not chapter:
        raise HTTPException(status_code=404, detail="Bab tidak ditemukan.")
    if chapter.story.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Kamu tidak berhak mengedit bab ini.")

    for key, value in chapter_update.model_dump(exclude_unset=True).items():
        setattr(chapter, key, value)

    db.commit()
    db.refresh(chapter)
    return build_chapter_response(chapter)


@app.delete("/chapters/{chapter_id}")
def delete_chapter(
    chapter_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    chapter = db.query(models.Chapter).filter(models.Chapter.id == chapter_id).first()
    if not chapter:
        raise HTTPException(status_code=404, detail="Bab tidak ditemukan.")
    if chapter.story.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Kamu tidak berhak menghapus bab ini.")

    db.delete(chapter)
    db.commit()
    return {"message": "Bab berhasil dihapus."}


# ==================== 6. VOTE, KOMENTAR & LIBRARY ====================
@app.post("/chapters/{chapter_id}/vote", response_model=schemas.VoteResponse)
def toggle_vote(
    chapter_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    chapter = db.query(models.Chapter).filter(models.Chapter.id == chapter_id).first()
    if not chapter:
        raise HTTPException(status_code=404, detail="Bab tidak ditemukan.")

    existing_vote = (
        db.query(models.ChapterVote)
        .filter(
            models.ChapterVote.user_id == current_user.id,
            models.ChapterVote.chapter_id == chapter_id,
        )
        .first()
    )

    if existing_vote:
        db.delete(existing_vote)
        db.commit()
        voted = False
    else:
        new_vote = models.ChapterVote(user_id=current_user.id, chapter_id=chapter_id)
        db.add(new_vote)
        db.commit()
        voted = True

    total_votes = (
        db.query(models.ChapterVote)
        .filter(models.ChapterVote.chapter_id == chapter_id)
        .count()
    )
    return {"chapter_id": chapter_id, "voted": voted, "votes_count": total_votes}


@app.post("/chapters/{chapter_id}/comments", response_model=schemas.CommentResponse)
def add_comment(
    chapter_id: int,
    comment: schemas.CommentCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    chapter = db.query(models.Chapter).filter(models.Chapter.id == chapter_id).first()
    if not chapter:
        raise HTTPException(status_code=404, detail="Bab tidak ditemukan.")

    new_comment = models.ChapterComment(
        user_id=current_user.id,
        chapter_id=chapter_id,
        content=comment.content,
    )
    db.add(new_comment)
    db.commit()
    db.refresh(new_comment)

    return {
        "id": new_comment.id,
        "chapter_id": new_comment.chapter_id,
        "user_id": current_user.id,
        "username": current_user.username,
        "content": new_comment.content,
        "created_at": new_comment.created_at,
    }


@app.get("/chapters/{chapter_id}/comments", response_model=List[schemas.CommentResponse])
def get_comments(chapter_id: int, db: Session = Depends(get_db)):
    comments = (
        db.query(models.ChapterComment)
        .filter(models.ChapterComment.chapter_id == chapter_id)
        .order_by(models.ChapterComment.created_at.desc())
        .all()
    )
    return [
        {
            "id": c.id,
            "chapter_id": c.chapter_id,
            "user_id": c.user_id,
            "username": c.user.username,
            "content": c.content,
            "created_at": c.created_at,
        }
        for c in comments
    ]


@app.post("/stories/{story_id}/library", response_model=schemas.LibraryToggleResponse)
def toggle_library(
    story_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    story = db.query(models.Story).filter(models.Story.id == story_id).first()
    if not story:
        raise HTTPException(status_code=404, detail="Cerita tidak ditemukan.")

    existing_item = (
        db.query(models.LibraryItem)
        .filter(
            models.LibraryItem.user_id == current_user.id,
            models.LibraryItem.story_id == story_id,
        )
        .first()
    )

    if existing_item:
        db.delete(existing_item)
        db.commit()
        return {
            "story_id": story_id,
            "saved": False,
            "message": "Cerita dihapus dari library.",
        }

    new_item = models.LibraryItem(user_id=current_user.id, story_id=story_id)
    db.add(new_item)
    db.commit()
    return {"story_id": story_id, "saved": True, "message": "Cerita disimpan ke library."}


@app.get("/users/me/library", response_model=List[schemas.StoryResponse])
def get_my_library(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    items = (
        db.query(models.LibraryItem)
        .filter(models.LibraryItem.user_id == current_user.id)
        .all()
    )
    return [item.story for item in items if item.story]
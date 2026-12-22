from datetime import datetime
from typing import List, Optional, Literal
from pydantic import BaseModel, EmailStr, model_validator


# --- USER ---
class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str
    bio: Optional[str] = None


class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    bio: Optional[str] = None

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


# --- CHARACTER ---
class CharacterCreate(BaseModel):
    name: str
    avatar_url: Optional[str] = None
    position: Literal["left", "right"] = "left"
    bubble_color: str = "#E5E7EB"


class CharacterResponse(CharacterCreate):
    id: int
    story_id: int

    class Config:
        from_attributes = True


# --- CHAPTER ---
class ChatBubble(BaseModel):
    character_id: Optional[int] = None
    type: Literal["text", "image", "narration"] = "text"
    text: Optional[str] = None
    image_url: Optional[str] = None
    time: Optional[str] = None


class ChapterCreate(BaseModel):
    chapter_number: int
    title: str
    format_type: Literal["narrative", "chat"]
    narrative_content: Optional[str] = None
    chat_content: Optional[List[ChatBubble]] = None
    is_published: bool = True

    @model_validator(mode="after")
    def validate_mode_content(self):
        if self.format_type == "narrative" and not self.narrative_content:
            raise ValueError("narrative_content wajib diisi jika memilih mode Wattpad (narrative).")
        if self.format_type == "chat" and not self.chat_content:
            raise ValueError("chat_content wajib diisi jika memilih mode AU (chat).")
        return self


class ChapterUpdate(BaseModel):
    title: Optional[str] = None
    narrative_content: Optional[str] = None
    chat_content: Optional[List[ChatBubble]] = None
    is_published: Optional[bool] = None


class ChapterResponse(BaseModel):
    id: int
    story_id: int
    chapter_number: int
    title: str
    format_type: str
    narrative_content: Optional[str] = None
    chat_content: Optional[List[dict]] = None
    is_published: bool
    votes_count: int = 0
    comments_count: int = 0
    created_at: datetime

    class Config:
        from_attributes = True


class ChapterDetailResponse(ChapterResponse):
    characters: List[CharacterResponse] = []


# --- STORY ---
class StoryCreate(BaseModel):
    title: str
    synopsis: Optional[str] = None
    genre: str
    cover_url: Optional[str] = None


class StoryUpdate(BaseModel):
    title: Optional[str] = None
    synopsis: Optional[str] = None
    genre: Optional[str] = None
    cover_url: Optional[str] = None
    status: Optional[Literal["ongoing", "completed"]] = None


class StoryResponse(StoryCreate):
    id: int
    author_id: int
    author_username: str
    status: str
    created_at: datetime
    characters: List[CharacterResponse] = []

    class Config:
        from_attributes = True


# --- INTERACTION ---
class VoteResponse(BaseModel):
    chapter_id: int
    voted: bool
    votes_count: int


class CommentCreate(BaseModel):
    content: str


class CommentResponse(BaseModel):
    id: int
    chapter_id: int
    user_id: int
    username: str
    content: str
    created_at: datetime


class LibraryToggleResponse(BaseModel):
    story_id: int
    saved: bool
    message: str
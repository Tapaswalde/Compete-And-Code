from datetime import datetime
from pydantic import BaseModel,EmailStr,Field,ConfigDict

class UserRegisterRequest(BaseModel):
    username:str=Field(...,min_length=3,max_length=30,pattern="^[a-zA-Z0-9_]+$")
    email:EmailStr
    password:str=Field(...,min_length=8,max_length=128)
class UserLoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserResponse(BaseModel):
    id: int
    username: str
    email: EmailStr
    is_admin: bool
    total_matches: int
    wins: int
    losses: int
    draws: int
    highest_score: int
    total_points: int
    rating: int
    created_at: datetime

# Allows Pydantic to read attributes directly from SQLAlchemy ORM model instances
model_config = ConfigDict(from_attributes=True)
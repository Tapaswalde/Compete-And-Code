from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import select

from app.models.user import User
from app.schemas.auth import UserRegisterRequest, UserLoginRequest
from app.core.security import hash_password, verify_password, create_access_token


def register_user(db: Session, payload: UserRegisterRequest) -> User:
    # Check if email or username already exists
    existing_email = db.scalar(select(User).where(User.email == payload.email.lower()))
    if existing_email:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )

    existing_username = db.scalar(select(User).where(User.username == payload.username))
    if existing_username:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This username is already taken.",
        )

    user = User(
        username=payload.username,
        email=payload.email.lower(),
        hashed_password=hash_password(payload.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)  # Reloads database-generated fields (id, created_at, defaults)
    return user


def authenticate_user(db: Session,payload: UserLoginRequest) -> str:
    user=db.scalar(select(User).where(User.email==payload.email.lower()))

    if not user or not verify_password(payload.password,user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials.",
            headers={"WWW-Authenticate":"Bearer"},
        )
    return create_access_token(subject=user.id)
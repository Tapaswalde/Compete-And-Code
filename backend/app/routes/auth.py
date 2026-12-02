from fastapi import APIRouter,Depends,status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.schemas.auth import (UserRegisterRequest,UserLoginRequest,TokenResponse,UserResponse)

from app.service.auth_service import register_user,authenticate_user
from app.core.dependencies import get_current_user

router=APIRouter(prefix="/auth",tags=["Authentication"])

@router.post("/register",response_model=UserResponse,status_code=status.HTTP_201_CREATED)
def register(payload:UserRegisterRequest,db:Session=Depends(get_db)):
    return register_user(db,payload)


@router.post("/login",response_model=TokenResponse)
def login(payload:UserLoginRequest,db:Session=Depends(get_db)):
    access_token=authenticate_user(db,payload)
    return TokenResponse(access_token=access_token)

@router.get("/me",response_model=UserResponse)
def get_me(current_user:User=Depends(get_current_user)):
    return current_user

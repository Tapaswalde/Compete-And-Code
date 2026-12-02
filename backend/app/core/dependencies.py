from fastapi import Depends,HTTPException,status
from fastapi.security import HTTPBearer,HTTPAuthorizationCredentials
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.core.security import decode_access_token

#Extracts the token from "Authorization: Bearer <token>"
bearer_scheme=HTTPBearer()

def get_current_user(credentials: HTTPAuthorizationCredentials=Depends(bearer_scheme),
                     db: Session=Depends(get_db)) -> User:
    token=credentials.credentials
    payload=decode_access_token(token)

    if payload is None or "sub" not in payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token.",
            headers={"WWW-Authenticate":"Bearer"},
        )

    user=db.get(User,int(payload["sub"]))
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User associated with this token no longer exists.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user

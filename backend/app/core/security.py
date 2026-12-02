from datetime import datetime,timedelta,timezone
import jwt
from pwdlib import PasswordHash
from app.core.config import settings

# recomended() configure Argon2id with safe meomry

password_hash=PasswordHash.recommended()

def hash_password(plain_password:str) -> str:
    "argon2id hash password"
    return password_hash.hash(plain_password)

def verify_password(plain_password:str,hashed_password:str)->bool:
    "verifies plain-text password with crypted one"
    return password_hash.verify(plain_password,hashed_password)

def create_access_token(subject: str|int,expires_delta:timedelta | None=None) -> str:
    """
    Creates a signed JWT containing the user's ID ('sub') and expiration ('exp').
    """
    expire=datetime.now(timezone.utc)+(
        expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )

    payload={
        "sub":str(subject),
        "exp":expire
    }

    return jwt.encode(payload,settings.SECRET_KEY,algorithm=settings.ALGORITHM)

def decode_access_token(token:str) -> dict|None:
    """
    Decodes and verifies a JWT signature and expiration.
    Returns the payload dict if valid, or None if expired/tampered.
    """
    try:
        return jwt.decode(token,settings.SECRET_KEY,algorithms=[settings.ALGORITHM])
    except jwt.PyJWTError:
        return None

    
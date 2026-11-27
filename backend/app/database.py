from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase
from app.core.config import settings

engine=create_engine(
    settings.DATABASE_URL,
    pool_pre_ping=True,
    pool_recycle=3600
)

SessionLocal=sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)


class Base(DeclarativeBase):
    """Base class that all SQLAlchemy ORM models inherit from."""
    pass


def get_db():
    """
    FastAPI dependency that yields a database session per HTTP request
    and guarantees it is closed once the request finishes.
    """
    db=SessionLocal()
    try:
        yield db
    finally:
        db.close()

        
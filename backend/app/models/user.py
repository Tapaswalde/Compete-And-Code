from datetime import datetime, timezone
from sqlalchemy import String, Integer, DateTime, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base

class User(Base):
    __tablename__="users"

    id:Mapped[int]=mapped_column(primary_key=True,index=True)
    username:Mapped[str]=mapped_column(String(50),unique=True,index=True,nullable=False)
    email:Mapped[str]=mapped_column(String(255),unique=True,index=True,nullable=False)
    hashed_password:Mapped[str]=mapped_column(String(255),nullable=False)
    is_admin:Mapped[bool]=mapped_column(Boolean,default=False,nullable=False)

    #Competitive statistics

    total_matches:Mapped[int]=mapped_column(Integer,default=0,nullable=False)
    wins:Mapped[int]=mapped_column(Integer,default=0,nullable=False)
    losses:Mapped[int]=mapped_column(Integer,default=0,nullable=False)
    draws:Mapped[int]=mapped_column(Integer,default=0,nullable=False)
    highest_score:Mapped[int]=mapped_column(Integer,default=0,nullable=False)
    total_points:Mapped[int]=mapped_column(Integer,default=0,nullable=False)
    rating:Mapped[int]=mapped_column(Integer,default=1200,index=True,nullable=False)

    created_at:Mapped[datetime]=mapped_column(
        DateTime(timezone=True),
        default=lambda:datetime.now(timezone.utc),
        nullable=False,
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
        nullable=False,
    )

    #Relationships
    participations=relationship("MatchParticipant",back_populates="user")
    submissions=relationship("Submission",back_populates="user")



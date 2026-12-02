from datetime import datetime, timezone
from sqlalchemy import String, Integer, DateTime, ForeignKey, UniqueConstraint, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class Match(Base):
    __tablename__ = "matches"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    status: Mapped[str] = mapped_column(
        String(30), default="language_selection", index=True, nullable=False
    )  # language_selection, in_progress, completed, cancelled
    selected_language: Mapped[str | None] = mapped_column(String(20), nullable=True)
    problem_ids: Mapped[list] = mapped_column(JSON, default=list, nullable=False)

    start_time: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    end_time: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    duration: Mapped[int] = mapped_column(Integer, default=900, nullable=False)  # 900s = 15 mins

    winner_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False
    )

    participants = relationship("MatchParticipant", back_populates="match", cascade="all, delete-orphan")
    submissions = relationship("Submission", back_populates="match")


class MatchParticipant(Base):
    __tablename__ = "match_participants"
    __table_args__ = (
        # Database-level guard: a user cannot join the exact same match twice
        UniqueConstraint("match_id", "user_id", name="uq_match_user"),
    )

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    match_id: Mapped[int] = mapped_column(ForeignKey("matches.id", ondelete="CASCADE"), index=True, nullable=False)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True, nullable=False)

    score: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    problems_solved: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    final_rank: Mapped[int | None] = mapped_column(Integer, nullable=True)  # 1 = winner, 2 = loser
    rating_before: Mapped[int] = mapped_column(Integer, nullable=False)
    rating_after: Mapped[int | None] = mapped_column(Integer, nullable=True)
    violation_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    status: Mapped[str] = mapped_column(String(30), default="active", nullable=False)  # active, finished, disqualified

    match = relationship("Match", back_populates="participants")
    user = relationship("User", back_populates="participations")
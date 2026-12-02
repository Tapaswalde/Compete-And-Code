from datetime import datetime, timezone
from sqlalchemy import String, Integer, Text, Boolean, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database import Base


class Problem(Base):
    __tablename__ = "problems"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(200), unique=True, nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    difficulty: Mapped[str] = mapped_column(String(20), index=True, nullable=False)  # easy, medium, hard
    category: Mapped[str] = mapped_column(String(30), index=True, nullable=False)    # coding, debugging
    supported_languages: Mapped[list] = mapped_column(JSON, default=["python", "cpp", "java"], nullable=False)
    starter_code: Mapped[dict] = mapped_column(JSON, default=dict, nullable=False)

    input_format: Mapped[str] = mapped_column(Text, nullable=False)
    output_format: Mapped[str] = mapped_column(Text, nullable=False)
    constraints: Mapped[str] = mapped_column(Text, nullable=False)
    time_limit: Mapped[float] = mapped_column(Float, default=2.0, nullable=False)      # seconds
    memory_limit: Mapped[int] = mapped_column(Integer, default=256, nullable=False)  # MB

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), nullable=False
    )

    # cascade="all, delete-orphan" deletes test cases automatically if a problem is deleted
    test_cases = relationship("TestCase", back_populates="problem", cascade="all, delete-orphan")
    submissions = relationship("Submission", back_populates="problem")


class TestCase(Base):
    __tablename__ = "test_cases"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    problem_id: Mapped[int] = mapped_column(ForeignKey("problems.id", ondelete="CASCADE"), index=True, nullable=False)
    input_data: Mapped[str] = mapped_column(Text, nullable=False)
    expected_output: Mapped[str] = mapped_column(Text, nullable=False)
    is_sample: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    points: Mapped[int] = mapped_column(Integer, default=10, nullable=False)

    problem = relationship("Problem", back_populates="test_cases")
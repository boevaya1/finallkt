from typing import Literal
from pydantic import BaseModel, Field

TaskStatus = Literal["Новая", "В работе", "Готово"]
TaskPriority = Literal["Низкий", "Средний", "Высокий"]

class TaskCreate(BaseModel):
    title: str = Field(min_length=1, max_length=120)
    description: str = Field(default="", max_length=500)
    priority: TaskPriority = "Средний"

class TaskUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=120)
    description: str | None = Field(default=None, max_length=500)
    status: TaskStatus | None = None
    priority: TaskPriority | None = None

class Task(BaseModel):
    id: int
    title: str
    description: str
    status: TaskStatus
    priority: TaskPriority
    created_at: str

from fastapi import APIRouter, HTTPException, status
from database import get_connection
from models.task import Task, TaskCreate, TaskUpdate
from routers.websocket import manager

router = APIRouter(prefix="/api/tasks", tags=["tasks"])

def row_to_task(row):
    return dict(row)

@router.get("", response_model=list[Task])
def get_tasks():
    with get_connection() as connection:
        rows = connection.execute("SELECT * FROM tasks ORDER BY id DESC").fetchall()
    return [row_to_task(row) for row in rows]

@router.post("", response_model=Task, status_code=status.HTTP_201_CREATED)
async def create_task(payload: TaskCreate):
    with get_connection() as connection:
        cursor = connection.execute(
            "INSERT INTO tasks (title, description, priority) VALUES (?, ?, ?)",
            (payload.title.strip(), payload.description, payload.priority)
        )
        connection.commit()
        row = connection.execute(
            "SELECT * FROM tasks WHERE id = ?", (cursor.lastrowid,)
        ).fetchone()
    task = row_to_task(row)
    await manager.broadcast({"type": "task_created", "task": task})
    return task

@router.patch("/{task_id}", response_model=Task)
async def update_task(task_id: int, payload: TaskUpdate):
    changes = payload.model_dump(exclude_unset=True)
    if not changes:
        raise HTTPException(status_code=400, detail="Нет полей для обновления")
    assignments = ", ".join(f"{field} = ?" for field in changes)
    values = list(changes.values()) + [task_id]
    with get_connection() as connection:
        cursor = connection.execute(
            f"UPDATE tasks SET {assignments} WHERE id = ?", values
        )
        connection.commit()
        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="Задача не найдена")
        row = connection.execute(
            "SELECT * FROM tasks WHERE id = ?", (task_id,)
        ).fetchone()
    task = row_to_task(row)
    await manager.broadcast({"type": "task_updated", "task": task})
    return task

@router.delete("/{task_id}")
async def delete_task(task_id: int):
    with get_connection() as connection:
        cursor = connection.execute("DELETE FROM tasks WHERE id = ?", (task_id,))
        connection.commit()
    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    await manager.broadcast({"type": "task_deleted", "task_id": task_id})
    return {"message": "Задача удалена", "task_id": task_id}

from fastapi import FastAPI, status, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from uuid import uuid4
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:3000"],
    allow_methods = ["*"]
)

class TaskScheme(BaseModel):
    id: str
    title: str
    completed: bool

class TaskCreateScheme(BaseModel):
    title: str

class TaskUpdateScheme(BaseModel):
    title: str | None = None
    completed: bool | None = None

    
tasks: list[TaskScheme] = []

@app.get("/tasks", status_code=status.HTTP_200_OK)
def read_task() -> list[TaskScheme]:
    return tasks

@app.post("/tasks", status_code=status.HTTP_201_CREATED)
def create_task(payload: TaskCreateScheme) -> TaskScheme:
    new_task = TaskScheme(id = str(uuid4()), title = payload.title, completed = False)

    tasks.append(new_task)
    return new_task

@app.patch("/tasks/{task_id}", status_code=status.HTTP_200_OK)
def update_task(task_id: str, payload: TaskUpdateScheme):
    for task in tasks:
        if task.id == task_id:
            if payload.title:
                task.title = payload.title
            if payload.completed is not None:
                task.completed = payload.completed

            return task


@app.delete("/tasks/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task_id):
    for task in tasks:
        if task.id == task_id:
            tasks.remove(task)

            return task


class CategoryScheme(BaseModel):
    id: str
    name: str

class CategoryCreateScheme(BaseModel):
    name: str

class CategoryUpdateSceme(BaseModel):
    name: str | None = None


categories: list[CategoryScheme] = []

@app.get("/categories", status_code=status.HTTP_200_OK)
def read_category() -> list[CategoryScheme]:
    return categories


@app.post("/categories", status_code=status.HTTP_201_CREATED)
def create_category(payload: CategoryCreateScheme) -> CategoryScheme:
    new_category = CategoryScheme(id = str(uuid4()), name = payload.name)

    categories.append(new_category)

    return new_category

@app.patch("/categories/{category_id}", status_code=status.HTTP_200_OK)
def update_category(category_id: str, payload: CategoryUpdateSceme):
    for category in categories:
        if category.id == category_id:
            if payload.name is not None:
                category.name = payload.name

            return category

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Task not found"
    )

@app.delete("/categories/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_category(category_id):
    for category in categories:
        if category.id == category_id:
            categories.remove(category)
            return 

    raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found"
        )
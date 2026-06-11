from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from datetime import datetime

from models import Task
from database import collection

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# HOME ROUTE
@app.get("/")
def home():

    return {
        "message": "Advanced Task Manager API Running"
    }

# ADD TASK
@app.post("/add-task")
def add_task(task: Task):

    task_data = task.dict()

    task_data["created_at"] = datetime.now().strftime(
        "%d-%m-%Y %I:%M %p"
    )

    collection.insert_one(task_data)

    return {
        "message": "Task Added Successfully"
    }

# GET TASKS
@app.get("/tasks")
def get_tasks():

    tasks = []

    for task in collection.find():

        task["_id"] = str(task["_id"])

        tasks.append(task)

    return tasks

# DELETE TASK
@app.delete("/delete-task/{title}")
def delete_task(title: str):

    collection.delete_one({
        "title": title
    })

    return {
        "message": "Task Deleted"
    }

# COMPLETE TASK
@app.put("/complete-task/{title}")
def complete_task(title: str):

    collection.update_one(
        {"title": title},
        {
            "$set": {
                "status": "Completed"
            }
        }
    )

    return {
        "message": "Task Completed"
    }

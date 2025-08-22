from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from scheduler.task_manager import start_scheduler
from models.blog_model import get_all_blogs

app = FastAPI(title="Agentic Blog Generator")

# Allow React frontend to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    start_scheduler()

@app.get("/")
def root():
    return {"message": "Agentic AI Blog Generator is running."}

@app.get("/blogs")
def get_blogs():
    return get_all_blogs()

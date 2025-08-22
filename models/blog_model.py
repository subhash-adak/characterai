from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()
client = MongoClient(os.getenv("MONGO_URI"))
db = client["agentic_blog"]
collection = db["posts"]

def save_blog_post(blog_data):
    blog_data["tags"] = ["AI", "News"]
    collection.insert_one(blog_data)

def get_all_blogs():
    return list(collection.find({}, {"_id": 0}))

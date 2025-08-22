# from pymongo import MongoClient

# # Replace this with your full working MongoDB URI with DB name
# MONGO_URI = "mongodb+srv://scabca2020:scabca2020@cluster0.om9ob.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

# # Connect to MongoDB
# client = MongoClient(MONGO_URI)

# # Select DB and Collection
# db = client["agentic_blog"]
# collection = db["test_collection"]

# # Insert a sample document
# result = collection.insert_one({"message": "hi"})

# # Confirm the insert
# print("Inserted ID:", result.inserted_id)

# # Fetch back to verify
# doc = collection.find_one({"_id": result.inserted_id})
# print("Fetched Document:", doc)

from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi

uri = "mongodb+srv://scabca2020:scabca2020@cluster0.om9ob.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
# Create a new client and connect to the server
client = MongoClient(uri, server_api=ServerApi('1'))

# Send a ping to confirm a successful connection
try:
    client.admin.command('ping')
    print("Pinged your deployment. You successfully connected to MongoDB!")
except Exception as e:
    print(e)
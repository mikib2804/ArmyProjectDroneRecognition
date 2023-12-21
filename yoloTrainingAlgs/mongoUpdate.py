from bson import ObjectId
from pymongo import MongoClient

class MongoUpdateFile:
    mongo_client = MongoClient('mongodb://localhost:27017')
    db = mongo_client.LostData
    col = db["filems"]
    
    def __init__(self, fileid):
        self.global_fileid = fileid

    def updateFileById(self):
        total_docs = MongoUpdateFile.col.count_documents({})
        print(MongoUpdateFile.col.name, "has", total_docs, "total documents.")
        doc = MongoUpdateFile.col.find_one_and_update(
            {"_id": ObjectId(self.global_fileid)},
            {"$set": {"ready": True}},
            upsert=True
        )

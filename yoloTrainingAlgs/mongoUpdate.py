from bson import ObjectId
from pymongo import MongoClient
import os


class MongoUpdateFile:
    mongo_client = MongoClient("mongodb://localhost:27017")
    db = mongo_client.LostData
    filesDb = db["filems"]
    DetectTbl = db["dtections"]
    Trackesdb = db["trackes"]

    # def __init__(self, fileid):
    #     self.global_fileid = fileid

    def __init__(self, fileid, originalname, mimetype, buffer, confLevel, xyxy):
        self.global_fileid = fileid
        self.global_originalname = originalname
        self.global_mimetype = mimetype
        self.global_buffer = buffer
        self.global_confLevel = confLevel
        self.global_xyxy = xyxy

    def updateFileById(self):
        total_docs = MongoUpdateFile.filesDb.count_documents({})
        print(MongoUpdateFile.filesDb.name, "has", total_docs, "total documents.")
        doc = MongoUpdateFile.filesDb.find_one_and_update(
            {"_id": ObjectId(self.global_fileid)},
            {"$set": {"ready": True}},
            upsert=True,
        )

    def addNewDroneById(self, droneId):

        new_object = {
            "videoId": str(self.global_fileid),
            "originalname": self.global_originalname,
            "base": "",
            "droneId": droneId,
            "buffer": self.global_buffer,
            "confLevel": self.global_confLevel,
            "xyxy": self.global_xyxy,
        }

        # print("newwwww", new_object)
        result = MongoUpdateFile.Trackesdb.insert_one(new_object)
        # findUpdateId = MongoUpdateFile.Trackesdb.find_one(
        #     {"videoId": str(self.global_fileid)}
        # )
        findDetectionBase = MongoUpdateFile.filesDb.find_one(
            {"_id": ObjectId(self.global_fileid)}
        )
        # print("baseeeee", findDetectionBase["base"])  # videoId ["_id"]
        MongoUpdateFile.Trackesdb.update_one(
            {"_id": result.inserted_id},
            # {"$push": {"DtectionsHistory": findUpdateId["_id"]}},
            {"$set": {"base": findDetectionBase["base"]}},
        )
        MongoUpdateFile.filesDb.update_one(
            {"_id": self.global_fileid},
            # {"$push": {"DtectionsHistory": findUpdateId["_id"]}},
            {"$push": {"DtectionsHistory": result.inserted_id}},
        )

    def saveVideoData(self):
        new_object = {
            "videoId": self.global_fileid,
            "originalname": self.global_originalname,
            "mimetype": self.global_mimetype,
            "base": "",
            "buffer": self.global_buffer,
            "confLevel": self.global_confLevel,
            "xyxy": self.global_xyxy,
        }
        insert_result = MongoUpdateFile.DetectTbl.insert_one(new_object)
        inserted_id = insert_result.inserted_id
        # print(f"Inserted global fileid ID: {self.global_fileid}")
        # print(f"Inserted document ID: {inserted_id}")
        doctetect = MongoUpdateFile.DetectTbl.find_one_and_update(
            {"_id": ObjectId(self.global_fileid)},
            {"$set": {"userId": self.global_fileid}},
            upsert=True,
        )
        docfile = MongoUpdateFile.filesDb.find_one_and_update(
            {"_id": ObjectId(self.global_fileid)},
            {"$push": {"DtectionsHistory": inserted_id}},
            upsert=True,
        )

    def get_all_Camfiles(self):
        files = MongoUpdateFile.filesDb.find()
        file_ids = []
        if files:
            for camId in files:
                # print(camId)
                file_ids.append(
                    {
                        "dId": camId["_id"],
                        "camVideoName": camId["videoName"],
                        "baseName": camId["base"],
                        "numOfDetection": len(camId["DtectionsHistory"]),
                    }
                )
        return file_ids

    def get_file_by_id(self):
        files = MongoUpdateFile.filesDb.find_one({"_id": self.global_fileid})
        return files

import base64
import os
import time
from flask import Flask, jsonify, request
from flask_cors import CORS
from StatisticDataSchema import StatisticDataSchema
from check import DroneDetection
from mongoUpdate import MongoUpdateFile
from trackCheck import DroneTracker
from flask_socketio import SocketIO, Namespace, send
from threading import Thread, Event
import threading
import multiprocessing

# import eventlet
# eventlet.monkey_patch()

# import asyncio
# from gunicorn import util


class DroneServer:
    def __init__(self):
        # self.file_name = ''
        # self.fileId=''
        self.event = Event()
        self.app = Flask(__name__)
        self.socketio = SocketIO(
            self.app,
            cors_allowed_origins="*",
            always_connect=True,
            async_mode="threading",
        )
        self.connected_clients = set()
        self.running_flag = True
        self.thread = None
        self.threadAdday = []
        CORS(self.app)  # Enable Cross-Origin Resource Sharing (CORS)
        self.create_allCameras()
        getClientRequests = threading.Timer(0.0, self.handleClientRequest, args=())
        # getClientRequests.name = "get_Client_Requests"
        getClientRequests.start()
        # self.app.add_url_rule("/api/data/", "get_data", self.getSchema, methods=["GET"])
        # self.socketio.on_event('client_video_message', self.handle_message)# ,namespace='/test'
        # self.socketio.on_event('disconnectclient',self.stopyoloDetection)

    def handleClientRequest(self):
        self.app.add_url_rule(
            "/pyServer/data/", "get_data", self.getSchema, methods=["GET"]
        )

    def getSchema(self):
        message = request.args.get("message")  # Get the message from the request
        print(message)
        if message is None:
            return jsonify({"error": "File name parameter is missing"}), 400
        plotter = StatisticDataSchema()
        bufferData, maxBase = plotter.plot_data()
        base64_data = base64.b64encode(bufferData).decode(
            "utf-8"
        )  # very important for sending buffer correctly using base64.b64encode("").decode("utf-8")
        return jsonify({"graphBuffer": base64_data, "maxDroneBase": maxBase}), 200

    def my_function_handler(self, data):
        print(data)

    def create_allCameras(self):
        obj = MongoUpdateFile(None, None, None, None, None, None)
        camList = obj.get_all_Camfiles()
        print(camList)
        for camId in camList:
            self.singleCameraCreation(camId)
            # print(camId)

        ckeckDataBaseThread = threading.Timer(3.0, self.ckeckDataBase, args=(camList,))
        # ckeckDataBaseThread.name = "scanDataBase_thread"
        ckeckDataBaseThread.start()

    def singleCameraCreation(self, camId):
        print("starting cameras :", camId)
        toNameSpace = "/" + str(camId["dId"])
        self.socketio.on_event(
            "my event", self.my_function_handler, namespace=toNameSpace
        )
        process_thread = Thread(
            target=self.openStreamUsingSocketIo,
            args=(camId["camVideoName"], camId["dId"], camId["baseName"]),
            daemon=True,
        )
        process_thread.name = "process_thread " + str(camId["dId"])
        process_thread.start()
        self.threadAdday.append(process_thread)

    def ckeckDataBase(self, camList):
        print("ckeckDataBase")

        camObjHolder = MongoUpdateFile(None, None, None, None, None, None)
        newData = camObjHolder.get_all_Camfiles()
        old_ids = {obj["dId"] for obj in camList}
        new_ids = {obj["dId"] for obj in newData}
        new_variable_ids = new_ids - old_ids
        new_variables = [obj for obj in newData if obj["dId"] in new_variable_ids]
        if new_variables:
            for var in new_variables:
                self.singleCameraCreation(var)
                print("adding new camera")
        # remove len check only new array data if not exists in old data
        # self.singleCameraCreation()
        # for delete remove using loop on threadAdday and kill thread with name equals process_thread "+str(camId['dId']
        ckeckDataBaseThread = threading.Timer(3.0, self.ckeckDataBase, args=(newData,))
        ckeckDataBaseThread.start()
        print("helo after ")

    def stopyoloDetection(self, message):
        print("the message", message)
        # if(message=='stopFunction'):
        print("in stop funtion")
        self.running_flag = False
        modified_message = "STOP MESSGAE"
        # self.thread.
        self.socketio.emit("disconnect", modified_message)

    def handle_message(self, message):
        data = message.get("data", {})
        print(data)
        file_info = data.get("file", {})
        encoded_file_name = file_info.get("encodedFileName")
        id_value = data.get("id")
        print(f"Message from client: {data}")
        # Broadcast the message to all connected clients
        if data:
            modified_message = "GOT DATA"
            self.socketio.emit("message_from_server", modified_message)
            self.running_flag = True
            print("after background task")
            process_thread = Thread(
                target=self.openStreamUsingSocketIo(encoded_file_name, id_value)
            )
            process_thread.name = "process_thread"
            process_thread.start()
        else:
            modified_message = "the message from client is possibly NULL"
            self.socketio.emit("message_from_server", modified_message)

    def process_file(self, event, droneDetection):
        print("Waiting for the file to be downloaded...")
        # while True:
        # event.wait()  # Wait for the event to be set
        droneDetection.openStreamUsingSocketIo(
            "video (1080p).mp4", "65bf488772af4d8dde4714ab"
        )
        # event.clear()

    def openStreamUsingSocketIo(self, streamFilename, streamFileId, baseName):
        modified_streamFilename = streamFilename.replace("%20", " ")
        # self.file_name = modified_streamFilename
        toNameSpace = "/" + str(streamFileId)
        # print('the id ', self.fileId)
        if modified_streamFilename is None:
            self.socketio.emit(
                "message_from_server", "data is null", namespace=toNameSpace
            )
        uploads_dir = rf"C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads"
        video_path = os.path.join(uploads_dir, modified_streamFilename)
        objVideoDetect = DroneTracker(
            self, video_path, modified_streamFilename, streamFileId
        )  #
        target = objVideoDetect.track_video(
            self.socketio, toNameSpace, baseName, streamFileId
        )

        obj = MongoUpdateFile(streamFileId, None, None, None, None, None)
        # obj.updateFileById()

    def get_data_using_detect(self):
        file_name = request.args.get("file")
        fileId = request.args.get("id")
        # print('the id ', self.fileId)
        if file_name is None:
            return jsonify({"error": "File name parameter is missing"}), 400

        uploads_dir = rf"C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads"
        video_path = os.path.join(uploads_dir, file_name)

        objVideoDetect = DroneDetection(video_path, fileId)
        objVideoDetect.detectDrone(file_name)

        obj = MongoUpdateFile(fileId, None, None, None, None, None)
        # obj.updateFileById()

        return jsonify({"drone video Completed": file_name})

    def get_data_using_track(self):
        file_name = request.args.get("file")
        fileId = request.args.get("id")
        # print('the id ', self.fileId)
        if file_name is None:
            return jsonify({"error": "File name parameter is missing"}), 400

        uploads_dir = rf"C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads"
        video_path = os.path.join(uploads_dir, file_name)

        objVideoDetect = DroneTracker(video_path, file_name, fileId)
        objVideoDetect.track_video(self.socketio)

        obj = MongoUpdateFile(fileId, None, None, None, None, None)
        # obj.updateFileById()

        return jsonify({"drone video Completed": file_name})

    def run(self):
        self.app.run(debug=True)  # Run the Flask app
        self.app.socketio.run(self.app, debug=True, port=5000)


def main():
    print(
        """
    ___  ____      _                _ _      ______             _                               _           _   
    |  \/  (_)    | |              | ( )     | ___ \           | |                             (_)         | |  
    | .  . |_  ___| |__   __ _  ___| |/ ___  | |_/ / __ _ _ __ | | _____ _ __   _ __  _ __ ___  _  ___  ___| |_ 
    | |\/| | |/ __| '_ \ / _` |/ _ \ | / __| | ___ \/ _` | '_ \| |/ / _ \ '__| | '_ \| '__/ _ \| |/ _ \/ __| __|
    | |  | | | (__| | | | (_| |  __/ | \__ \ | |_/ / (_| | | | |   <  __/ |    | |_) | | | (_) | |  __/ (__| |_ 
    \_|  |_/_|\___|_| |_|\__,_|\___|_| |___/ \____/ \__,_|_| |_|_|\_\___|_|    | .__/|_|  \___/| |\___|\___|\__|
                                                                               | |            _/ |              
                                                                               |_|           |__/       """
    )
    obj = DroneServer()
    obj.app.run()  # You need to call the run method to start the Flask server


if __name__ == "__main__":
    main()

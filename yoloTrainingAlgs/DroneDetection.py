import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from check import DroneDetection
from mongoUpdate import MongoUpdateFile
from trackCheck import DroneTracker
from flask_socketio import SocketIO ,Namespace, send
from threading import Thread, Event
import multiprocessing

# import eventlet
# eventlet.monkey_patch()

# import asyncio
# from gunicorn import util

class DroneServer:
    def __init__(self):
        self.file_name = ''
        self.fileId=''
        self.event = Event()
        self.app = Flask(__name__)
        self.socketio = SocketIO(self.app,cors_allowed_origins="*", always_connect=True, async_mode="threading")
        self.connected_clients = set()
        self.running_flag = True
        self.thread=None
        self.threadAdday=[]
        CORS(self.app)  # Enable Cross-Origin Resource Sharing (CORS)
        self.create_allCameras()
        # self.socketio.on_event('client_video_message', self.handle_message)# ,namespace='/test'
        # self.socketio.on_event('disconnectclient',self.stopyoloDetection)

    def my_function_handler(self,data):
        print(data)
        

    def create_allCameras(self,):
        obj = MongoUpdateFile(self.fileId,None,None,None,None,None)
        camList=obj.get_all_Camfiles()
        print(camList)
        for camId in camList:
            print('starting cameras :', camId)
            
            toNameSpace='/'+str(camId['dId'])
            self.socketio.on_event('my event', self.my_function_handler, namespace=toNameSpace)
            
            # self.socketio.on_event('client_video_message', self.handle_message,toNameSpace)
            process_thread = Thread(target=self.openStreamUsingSocketIo , args=(camId['camVideoName'],camId['dId'],camId['baseName']),daemon=True)
            process_thread.name = "process_thread "+str(camId['dId'])
            process_thread.start()
            self.threadAdday.append(process_thread)
            # print(camId)
        # fetch from db all cameras
        # loop for each camera
        #     create self.socketio.on_event('client_video_message', self.handle_message)# ,namespace='/cameraid'
        #     create thread for each file process_thread = Thread(target=self.openStreamUsingSocketIo(encoded_file_name,id_value))
        # 
        # 
        
    def stopyoloDetection(self,message):
        print('the message',message)
        # if(message=='stopFunction'):
        print('in stop funtion')
        self.running_flag=False
        modified_message='STOP MESSGAE'
        # self.thread.
        self.socketio.emit('disconnect', modified_message)
        
    def handle_message(self,message):
        data = message.get('data', {})
        print(data)
        file_info = data.get('file', {})
        encoded_file_name = file_info.get('encodedFileName')
        id_value = data.get('id')
        print(f"Message from client: {data}")
        # Broadcast the message to all connected clients
        if(data):
            modified_message = 'GOT DATA'
            self.socketio.emit('message_from_server', modified_message)
            self.running_flag = True
            print('after background task')
            process_thread = Thread(target=self.openStreamUsingSocketIo(encoded_file_name,id_value))
            process_thread.name = "process_thread"
            process_thread.start()
        else:
            modified_message = 'the message from client is possibly NULL'
            self.socketio.emit('message_from_server', modified_message)
    
    
    def process_file(self,event, droneDetection):
        print("Waiting for the file to be downloaded...")
        # while True:
            # event.wait()  # Wait for the event to be set
        droneDetection.openStreamUsingSocketIo("video (1080p).mp4","65bf488772af4d8dde4714ab")
            # event.clear()
    
    def openStreamUsingSocketIo(self,streamFilename,streamFileId,baseName):
        modified_streamFilename = streamFilename.replace('%20', ' ')
        self.file_name = modified_streamFilename
        self.fileId = streamFileId
        toNameSpace='/'+str(streamFileId)
        # print('the id ', self.fileId)
        if self.file_name is None:
           self.socketio.emit('message_from_server', 'data is null',namespace=toNameSpace)
        uploads_dir = rf'C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads'
        video_path = os.path.join(uploads_dir, self.file_name)
        objVideoDetect = DroneTracker(self,video_path,self.file_name,self.fileId)#
        target=objVideoDetect.track_video(self.socketio,toNameSpace,baseName)
  
        
        obj = MongoUpdateFile(self.fileId,None,None,None,None,None)
        obj.updateFileById()
        
        
    def get_data_using_detect(self):
        self.file_name = request.args.get('file')
        self.fileId = request.args.get('id')
        # print('the id ', self.fileId)
        if self.file_name is None:
            return jsonify({'error': 'File name parameter is missing'}), 400
        
        uploads_dir = rf'C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads'
        video_path = os.path.join(uploads_dir, self.file_name)
        
        objVideoDetect = DroneDetection(video_path,self.fileId)
        objVideoDetect.detectDrone(self.file_name)
        
        obj = MongoUpdateFile(self.fileId,None,None,None,None,None)
        obj.updateFileById()
        
        return jsonify({'drone video Completed': self.file_name})
    
    
    
    
    def get_data_using_track(self):
        self.file_name = request.args.get('file')
        self.fileId = request.args.get('id')
        # print('the id ', self.fileId)
        if self.file_name is None:
            return jsonify({'error': 'File name parameter is missing'}), 400
        
        uploads_dir = rf'C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads'
        video_path = os.path.join(uploads_dir, self.file_name)
        
        objVideoDetect=DroneTracker(video_path,self.file_name,self.fileId)
        objVideoDetect.track_video(self.socketio)

        obj = MongoUpdateFile(self.fileId,None,None,None,None,None)
        obj.updateFileById()
        
        return jsonify({'drone video Completed': self.file_name})
    
    def run(self):
        self.app.run(debug=True)  # Run the Flask app
        self.app.socketio.run(self.app, debug=True, port=5000)

 
def main():
    obj = DroneServer()
    obj.app.run()  # You need to call the run method to start the Flask server

if __name__ == "__main__":
    main()

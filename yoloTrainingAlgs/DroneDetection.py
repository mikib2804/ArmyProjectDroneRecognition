import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from check import DroneDetection
from mongoUpdate import MongoUpdateFile
from trackCheck import DroneTracker
from flask_socketio import SocketIO, send
# import asyncio
# from gunicorn import util

class DroneServer:
    def __init__(self):
        self.file_name = ''
        self.fileId=''
        self.app = Flask(__name__)
        self.socketio = SocketIO(self.app,cors_allowed_origins="*")
        self.connected_clients = set()
        CORS(self.app)  # Enable Cross-Origin Resource Sharing (CORS)
        # self.app.add_url_rule('/api/data/', 'get_data', self.get_data_using_detect, methods=['GET'])
        
        self.socketio.on_event('client_video_message', self.handle_message)
        print(self.app.add_url_rule('/api/data/', 'get_data', self.get_data_using_track, methods=['GET']))
    
    
    def handle_message(self,message):
        data = message.get('data', {})
        file_info = data.get('file', {})
        encoded_file_name = file_info.get('encodedFileName')
        id_value = data.get('id')
        print(f"Message from client: {data}")
        # Broadcast the message to all connected clients
        if(data):
            modified_message = 'GOT DATA'
            self.socketio.emit('message_from_server', modified_message)   
            self.openStreamUsingSocketIo(encoded_file_name,id_value)
        else:
            modified_message = 'the message from client is possibly NULL'
            self.socketio.emit('message_from_server', modified_message)
    
    def openStreamUsingSocketIo(self,streamFilename,streamFileId):
        modified_streamFilename = streamFilename.replace('%20', ' ')
        self.file_name = modified_streamFilename
        self.fileId = streamFileId
        # print('the id ', self.fileId)
        if self.file_name is None:
           self.socketio.emit('message_from_server', 'dtat is null')
        uploads_dir = rf'C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads'
        video_path = os.path.join(uploads_dir, self.file_name)
        objVideoDetect=DroneTracker(video_path,self.file_name,self.fileId)
        objVideoDetect.track_video(self.socketio)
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

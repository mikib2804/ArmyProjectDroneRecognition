import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from check import DroneDetection
from mongoUpdate import MongoUpdateFile

class DroneServer:
    def __init__(self):
        self.file_name = ''
        self.fileId=''
        self.app = Flask(__name__)
        CORS(self.app)  # Enable Cross-Origin Resource Sharing (CORS)
        self.app.add_url_rule('/api/data/', 'get_data', self.get_data, methods=['GET'])

    def get_data(self):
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

    def run(self):
        self.app.run(debug=True)  # Run the Flask app

def main():
    obj = DroneServer()
    obj.run()  # You need to call the run method to start the Flask server

if __name__ == "__main__":
    main()

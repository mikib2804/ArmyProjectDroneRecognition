from ultralytics import YOLO
import os
import cv2 
from PIL import Image
import numpy as np
from flask import Flask, jsonify, request
from flask_cors import CORS
import subprocess
from mongoUpdate import MongoUpdateFile
import tensorflow as tf
import time

frames=[]
file_name=''
def creatNewImgPhoto(video_name):
    file_name_without_extension = os.path.splitext(video_name)[0]
    folder_name = rf'edited_Folder_For_{file_name_without_extension}'
    parent_directory = 'videos'
    # Create the directory with the specified name
    folder_path = os.path.join(parent_directory, folder_name)
    os.makedirs(folder_path, exist_ok=True)
    return folder_path

def DroneTracker(model, video_path, video_name):
    cap = cv2.VideoCapture(video_path)
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH) + 0.5)
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT) + 0.5)
    local_size = (width, height)
    if (cap.isOpened() == False):
        print("Error opening video stream or file")
    else:
       
        while cap.isOpened():
            ret, frame = cap.read()
            if ret:
                with tf.device('/GPU:0'):
                    results = model.predict(frame, show=True,conf=0.5)
                frame_ = results[0].plot()
                res=frame_[:,:,::-1]#convert to rgb format
                res=Image.fromarray(res)
                frames.append(res)
            else:
                cap.release()   
        cv2.destroyAllWindows()
        return local_size

def newEditedVideo(video_name,size):
    # fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    video_path = rf'C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads\edited_{video_name}'
    fourcc = cv2.VideoWriter_fourcc('V','P','8','0')
    video = cv2.VideoWriter(video_path, fourcc, 30, size)
    for frame in frames:
        # Convert PIL Image to numpy array
        frame_np = np.array(frame)
        # Convert RGB to BGR (as OpenCV uses BGR)
        frame_bgr = cv2.cvtColor(frame_np, cv2.COLOR_RGB2BGR)
        # Write the frame to the video
        video.write(frame_bgr)
    # Release the video object
    video.release()


def saveVideoFrames(video_name):
    pathofFolder=creatNewImgPhoto(video_name)
    counter=0
    for frame in frames:
        output_filename = rf"{pathofFolder}/{counter}output.png"
        frame.save(output_filename)
        counter+=1

def VideoCreate(model, video_path, save_path, video_name):
    with tf.device('/GPU:0'):
        # Perform prediction without saving initially
        results = model.predict(source=video_path, show=True)

        # Assuming 'results' contain the processed video frames encapsulated in the object
        frames = results.some_attribute_containing_frames  # Access frames attribute (hypothetical)

        # Write frames to a video file
        save_name = f"{save_path}/{video_name}"
        fourcc = cv2.VideoWriter_fourcc('V','P','8','0')
        height, width = frames[0].shape[:2] 

        # Initialize video writer
        out = cv2.VideoWriter(save_name, fourcc, 25.0, (width, height))
        for frame in frames:
            out.write(frame)  # Write frame to the video

        out.release()



app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing (CORS)
@app.route('/api/data/', methods=['GET'])
def get_data():
    global file_name
    file_name = request.args.get('file')
    fileId=request.args.get('id')
    print('the id ',fileId)
    if file_name is None:
        return jsonify({'error': 'File name parameter is missing'}), 400
    model_path = os.path.join('runs', 'detect', 'train', 'weights', 'best.pt')
    model = YOLO(model_path)
    uploads_dir = rf'C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads'
    video_path = os.path.join(uploads_dir, file_name)
    video_name = os.path.basename(video_path)
    start_time_gpu = time.time()
    # VideoCreate(model, 'input_video.mp4', '/path/to/save', 'edited_video.mp4', '/path/to/uploads_dir')
    VideoCreate(model,video_path,uploads_dir,video_name)
    # DroneTracker(model,video_path,video_name)
    end_time_gpu = time.time()
    gpu_time = end_time_gpu - start_time_gpu
    print(gpu_time)
    print(file_name)
    obj = MongoUpdateFile(fileId)
    obj.updateFileById()
    return jsonify({'drone video Complited': file_name})

    
def main():
    
    app.run(debug=True)

if __name__ == "__main__":
    main()
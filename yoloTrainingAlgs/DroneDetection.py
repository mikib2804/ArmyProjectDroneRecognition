from ultralytics import YOLO
import os
import cv2 
from PIL import Image
import numpy as np
from flask import Flask, jsonify, request
from flask_cors import CORS
import subprocess
size = (640, 480)  # Set the default size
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

def DroneTracker(model,video_path,video_name):
    # load video
    global size
    cap = cv2.VideoCapture(video_path)
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH) + 0.5)
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT) + 0.5)
    size = (width, height)
    pathofFolder=creatNewImgPhoto(video_name)
    # read frames
    if (cap.isOpened() == False):
        print("Error opening video stream or file")
    else:
        while cap.isOpened():
            ret, frame = cap.read()
            if ret:
                # detect objects
                # track objects
                results = model.track(frame, persist=False)
                # len(results[0].boxes.cls)
                # print("\033[92mDetected drones:\033[0m",{len(results[0].boxes.cls)})
                # plot results
                frame_ = results[0].plot()
                # visualize
                # cv2.imshow('frame', frame_)
                res=frame_[:,:,::-1]#convert to rgb format
                # out.write(res)
                res=Image.fromarray(res)
                frames.append(res)
                # saves all the instances of the detected drones
                conf_value = results[0].boxes.conf
                output_filename = rf"{pathofFolder}/{conf_value}output.png"
                res.save(output_filename)
                # if cv2.waitKey(25) & 0xFF == ord('q'):
                #     break
            else:
                cap.release()   
        # Release everything if job is finished
        # out.release()
        cv2.destroyAllWindows()

def newEditedVideo(video_name):
    # fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    video_path = rf'C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads\edited_{video_name}'
    print(size)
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
    
app = Flask(__name__)
CORS(app)  # Enable Cross-Origin Resource Sharing (CORS)
@app.route('/api/data/', methods=['GET'])
def get_data():
    global file_name
    file_name = request.args.get('file')

    if file_name is None:
        return jsonify({'error': 'File name parameter is missing'}), 400
    # load a custom model
    model_path = os.path.join('runs', 'detect', 'train', 'weights', 'best.pt')
    model = YOLO(model_path)
    # C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads
    uploads_dir = rf'C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads'
    video_path = os.path.join(uploads_dir, file_name)
    print(os.path.exists(video_path))
    print("\033[92mThe New video path:\033[0m",{video_path})
    video_name = os.path.basename(video_path)
    DroneTracker(model,video_path,video_name)
    newEditedVideo(video_name)
    # Process the file name or use it as needed in your server logic
    return jsonify({'drone video Complited': file_name})

    
def main():
    
    app.run(debug=True)

if __name__ == "__main__":
    main()

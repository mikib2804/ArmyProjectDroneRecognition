import cv2
from ultralytics import YOLO
import os
from PIL import Image
# Load the YOLOv8 model
model_path = os.path.join('runs', 'detect', 'train', 'weights', 'best.pt')
model=YOLO(model_path)

def saveCroppedImage(img,boxes,video_name,counter):
    folder_path=creatNewImgPhoto(video_name)
    for i, box in enumerate(boxes):
        x1, y1, x2, y2 = box
        # Crop the object using the bounding box coordinates
        ultralytics_crop_object = img[int(y1):int(y2), int(x1):int(x2)]
        # Save the cropped object as an image
        cv2.imwrite(rf'{folder_path}/ultralytics_crop_' + str(counter) + '.png', ultralytics_crop_object)
    
def creatNewImgPhoto(video_name):
    file_name_without_extension = os.path.splitext(video_name)[0]
    folder_name = rf'edited_Folder_For_{file_name_without_extension}'
    parent_directory = 'videos'
    # Create the directory with the specified name
    folder_path = os.path.join(parent_directory, folder_name)
    os.makedirs(folder_path, exist_ok=True)
    return folder_path


def makeDetection(results,img):
    for result in results:
        boxes = result.boxes.cpu().numpy()  # Get boxes on CPU in numpy
        for box in boxes:  # Iterate through the detected boxes
            r = box.xyxy[0].astype(int)  # Get corner points as integers
            # print(box)  # Print box coordinates
            class_name=result.names[int(box.cls[0])]
            confLevel=box.conf[int(box.cls[0])]*100
            if (int(confLevel) > 50):
                cv2.rectangle(img, (r[0], r[1]), (r[2], r[3]), (255,0,0), 4)  # Draw boxes on the image
                display_text = f'{class_name} {confLevel:.3f}%' #:.3f is to make a limit tree numbers after the point
                cv2.putText(img, display_text, (r[0], r[1] - 10), cv2.FONT_HERSHEY_TRIPLEX  , 0.5, (255,0,0), 1,
                            cv2.LINE_AA)
    return img

# makeDetection(results)


# Open the video file
def detectDrone(video_path,video_name):
    cap = cv2.VideoCapture(video_path)
    # Loop through the video frames
    counter=0
    while cap.isOpened():
        # Read a frame from the video
        success, frame = cap.read()
        if success:
            results = model(frame)
            annotated_frame=makeDetection(results,frame)
            boxes = results[0].boxes.xyxy.tolist()
            saveCroppedImage(annotated_frame,boxes,video_name,counter)
            print(boxes)
            # getImageInfoNadSave(results,counter)
            counter+=1
            cv2.imshow("YOLOv8 Inference", annotated_frame)
            if cv2.waitKey(1) & 0xFF == ord("q"):
                break
        else:
            break
    cap.release()
    cv2.destroyAllWindows()
    
video_path = rf"C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\yoloTrainingAlgs\videos\video (1080p).mp4"
detectDrone(video_path,'kyky')

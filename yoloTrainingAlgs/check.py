import cv2
from ultralytics import YOLO
import os
from PIL import Image
import numpy as np
import torch
from mongoUpdate import MongoUpdateFile


class DroneDetection:

    def __init__(self, video_path, fileId):
        self.model_path = os.path.join("runs", "detect", "train", "weights", "best.pt")
        self.model = YOLO(self.model_path)
        self.fileId = fileId
        self.global_video_path = video_path
        self.frames = []

    def newEditedVideo(self, video_name, size):
        toSave_video_path = rf"C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads\edited_{video_name}"
        fourcc = cv2.VideoWriter_fourcc("V", "P", "8", "0")
        video = cv2.VideoWriter(toSave_video_path, fourcc, 30, size)
        for frame in self.frames:
            # Convert PIL Image to numpy array
            frame_np = np.array(frame)
            # Convert RGB to BGR (as OpenCV uses BGR)
            frame_bgr = cv2.cvtColor(frame_np, cv2.COLOR_RGB2BGR)
            video.write(frame_np)
        # Release the video object
        self.frames.clear()
        video.release()

    def saveCroppedImage(self, img, boxes, video_name, counter, confLevel):
        folder_path = self.creatNewImgPhoto(video_name)
        for i, box in enumerate(boxes):
            x1, y1, x2, y2 = box
            # Crop the object using the bounding box coordinates
            ultralytics_crop_object = img[int(y1) : int(y2), int(x1) : int(x2)]
            # Save the cropped object as an image
            cv2.imwrite(
                rf"{folder_path}/ultralytics_crop_" + str(counter) + ".png",
                ultralytics_crop_object,
            )
            _, buffer = cv2.imencode(".jpg", img)
            # Specify the format as per your image format (JPEG, PNG, etc.)
            binary_data = buffer.tobytes()
            file_object = open(
                rf"{str(folder_path)}/ultralytics_crop_" + str(counter) + ".txt", "w"
            )
            if self.fileId and video_name and binary_data and confLevel and box:
                confBy = f"{confLevel:.3f}"
                obj = MongoUpdateFile(
                    self.fileId, video_name, "png", binary_data, confBy, box
                )
                obj.saveVideoData()
            file_object.write(f"{str(box)}\n")
            file_object.write(str(confLevel))
            file_object.close()

    def creatNewImgPhoto(self, video_name):
        file_name_without_extension = os.path.splitext(video_name)[0]
        folder_name = rf"edited_Folder_For_{file_name_without_extension}"
        parent_directory = "videos"
        # Create the directory with the specified name
        folder_path = os.path.join(parent_directory, folder_name)
        os.makedirs(folder_path, exist_ok=True)
        return folder_path

    def runOnGpu(self):
        device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        print(rf"printing {device} ")

    def makeDetection(self, results, img):
        self.runOnGpu()
        for result in results:
            boxes = result.boxes.cpu().numpy()  # Get boxes on CPU in numpy
            for box in boxes:  # Iterate through the detected boxes
                r = box.xyxy[0].astype(int)  # Get corner points as integers
                # print(box)  # Print box coordinates
                class_name = result.names[int(box.cls[0])]
                confLevel = box.conf[int(box.cls[0])] * 100
                if int(confLevel) > 50:
                    cv2.rectangle(
                        img, (r[0], r[1]), (r[2], r[3]), (255, 0, 0), 4
                    )  # Draw boxes on the image
                    display_text = f"{class_name} {confLevel:.3f}%"  #:.3f is to make a limit tree numbers after the point
                    cv2.putText(
                        img,
                        display_text,
                        (r[0], r[1] - 10),
                        cv2.FONT_HERSHEY_TRIPLEX,
                        0.5,
                        (255, 0, 0),
                        1,
                        cv2.LINE_AA,
                    )
        return img, confLevel

    def detectDrone(self, video_name):
        cap = cv2.VideoCapture(self.global_video_path)
        # Loop through the video frames
        counter = 0
        while cap.isOpened():
            # Read a frame from the video
            width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH) + 0.5)
            height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT) + 0.5)
            local_size = (width, height)
            success, frame = cap.read()
            if success:
                results = self.model(frame)
                annotated_frame, confLevel = self.makeDetection(results, frame)
                boxes = results[0].boxes.xyxy.tolist()

                self.frames.append(annotated_frame)
                self.saveCroppedImage(
                    annotated_frame, boxes, video_name, counter, confLevel
                )
                # getImageInfoNadSave(results,counter)
                counter += 1
                cv2.imshow("YOLOv8 Inference", annotated_frame)
                if cv2.waitKey(1) & 0xFF == ord("q"):
                    break
            else:
                break
        cap.release()
        cv2.destroyAllWindows()
        self.newEditedVideo(video_name, local_size)

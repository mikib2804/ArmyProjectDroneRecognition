from collections import defaultdict
import cv2
import numpy as np
import socketio
from ultralytics import YOLO
import os
from mongoUpdate import MongoUpdateFile
import json
from termcolor import colored
import base64
from flask import Flask, render_template, request
import torch
import numpy as np


class DroneTracker:

    def __init__(self, parentObj, video_path, video_name, fileId):
        # normal function to run on cpu
        device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        print(rf"printing {device} ")
        self.model_path = os.path.join("runs", "detect", "train", "weights", "best.pt")
        self.model = YOLO(self.model_path).to(device)
        self.fileId = fileId
        self.path_Video = video_path
        # self.cap = cv2.VideoCapture(video_path)
        self.track_history = defaultdict(lambda: [])
        self.class_names = []
        self.video_name = video_name
        # self.running_flag=True
        self.parentObj = parentObj
        self.amount_detected = 0
        self.speed = 0
        self.frames = []

    def calcSpeed(self, track):
        if len(track) > 1:
            dx = track[-1][0] - track[-2][0]
            dy = track[-1][1] - track[-2][1]
            distance = np.sqrt(dx**2 + dy**2)
            time_elapsed = 1
            speed = distance / time_elapsed
            # print(speed)
            # print(round(speed))
            return speed
        else:
            return 0

    def getDroneAmount(self, amount_detected, track_id):
        if amount_detected + 1 > track_id:
            return amount_detected, False
        else:
            return track_id, True

    def creatNewImgPhoto(self, video_name):
        file_name_without_extension = os.path.splitext(video_name)[0]
        folder_name = rf"edited_Folder_For_{file_name_without_extension}"
        parent_directory = "videos"
        # Create the directory with the specified name
        folder_path = os.path.join(parent_directory, folder_name)
        os.makedirs(folder_path, exist_ok=True)
        return folder_path

    def saveCroppedImage(self, img, box, video_name, counter, confLevel):
        folder_path = self.creatNewImgPhoto(video_name)
        x1, y1, x2, y2 = box
        # Crop the object using the bounding box coordinates
        ultralytics_crop_object = img[int(y1) : int(y2), int(x1) : int(x2)]
        # print(ultralytics_crop_object)
        # Save the cropped object as an image
        cv2.imwrite(
            rf"{folder_path}/ultralytics_crop_" + str(counter) + ".png",
            ultralytics_crop_object,
        )
        _, buffer = cv2.imencode(".png", ultralytics_crop_object)
        # Specify the format as per your image format (JPEG, PNG, etc.)
        binary_data = buffer.tobytes()
        # base64_string = base64.b64encode(binary_data).decode('utf-8')
        # .tobytes()
        file_object = open(
            rf"{str(folder_path)}/ultralytics_crop_" + str(counter) + ".txt", "w"
        )
        if self.fileId and video_name and binary_data and confLevel and box:
            confBy = f"{confLevel:.3f}"
            obj = MongoUpdateFile(
                self.fileId, video_name, "png", binary_data, confBy, box
            )
            obj.addNewDroneById(counter)  # this is the problem here
        file_object.write(f"{str(box)}\n")
        file_object.write(str(confLevel))
        file_object.close()

    def track_drones(self, boxes, track_ids, conf_levels, annotated_frame, toNameSpace):
        for box, track_id, conf_level, obj_class in zip(
            boxes, track_ids, conf_levels, self.class_names
        ):
            x, y, w, h = box
            track = self.track_history[track_id]
            track.append((float(x), float(y)))  # x, y center point
            # print(len(track))
            self.speed = self.calcSpeed(track)
            # print('the speed',self.speed)
            color = (255, 0, 0)
            cv2.rectangle(
                annotated_frame,
                (int(x - w / 2), int(y - h / 2)),
                (int(x + w / 2), int(y + h / 2)),
                color,
                thickness=2,
            )
            label = f"Class: {obj_class}, Confidence: {(conf_level*100):.3f}%"
            cv2.putText(
                annotated_frame,
                label,
                (int(x - w / 2), int(y - h / 2) - 25),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.5,
                color,
                thickness=2,
            )
            cv2.putText(
                annotated_frame,
                f"ID: {track_id}, Speed: {self.speed:.3f} units/frame",
                (int(x - w / 2), int(y - h / 2) - 10),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.5,
                color,
                thickness=2,
            )
            if len(track) > 40:
                track.pop(0)
            self.amount_detected, isNewDetected = self.getDroneAmount(
                self.amount_detected, track_id
            )
            points = np.hstack(track).astype(np.int32).reshape((-1, 1, 2))
            cv2.polylines(
                annotated_frame,
                [points],
                isClosed=False,
                color=(0, 0, 254),
                thickness=5,
            )
        # save the crope image
        if isNewDetected:
            # convert to x1 y1 x2 y2 from x y w h
            newBoxes = int(x - w / 2), int(y - h / 2), int(x + w / 2), int(y + h / 2)
            self.saveCroppedImage(
                annotated_frame, newBoxes, self.video_name, track_id, conf_level
            )
        self.frames.append(annotated_frame)
        cv2.imshow(f"YOLOv8 Tracking{toNameSpace}", annotated_frame)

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

    def check_WithMongo_if_FileExists(self, streamFileId):
        obj = MongoUpdateFile(streamFileId, None, None, None, None, None)
        return obj.get_file_by_id()

    def track_video(self, socket, toNameSpace, baseName, streamFileId):
        cap = cv2.VideoCapture(self.path_Video)
        counter = 0
        while cap.isOpened():
            # go to db if my file exists if not break
            counter += 1
            print("counter value", counter)
            if counter == 15:
                counter = 0
                if self.check_WithMongo_if_FileExists(streamFileId) == None:
                    break

            width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH) + 0.5)
            height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT) + 0.5)
            local_size = (width, height)
            # print(local_size)
            success, frame = cap.read()
            if not success:
                print("End of video stream or error occurred.", toNameSpace)
                cap.release()
                self.class_names.clear()
                # self.newEditedVideo(self.video_name,local_size)
                print("Amount of detected drones:", self.amount_detected)
                cap = cv2.VideoCapture(self.path_Video)
                width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH) + 0.5)
                height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT) + 0.5)
                local_size = (width, height)
                success, frame = cap.read()
            frame_rate = f"{cap.get(cv2.CAP_PROP_FPS):.2f}"
            print("fps!!!", frame_rate)
            if success and self.parentObj.running_flag:
                results = self.model.track(frame, persist=True, show=False)
                boxes = results[0].boxes.xywh.cpu()
                # makes the program avoid all the algorithems if not detected
                if results[0].boxes.id == None:
                    annotated_frame = frame.copy()
                    _, buffer = cv2.imencode(".jpg", annotated_frame)
                    track_ids = []
                    conf_levels = []
                    frame_base64 = base64.b64encode(buffer.tobytes()).decode("utf-8")
                    socket.emit(
                        "video_chunk",
                        {
                            "frame": frame_base64,
                            "track_ids": track_ids,
                            "conf_levels": conf_levels,
                            "baseName": baseName,
                            "fps": frame_rate,
                        },
                        namespace=toNameSpace,
                    )
                    continue
                track_ids = results[0].boxes.id.int().cpu().tolist()
                self.class_names.append(results[0].names[0])
                conf_levels = (
                    results[0].boxes.conf.cpu().tolist()
                    if hasattr(results[0].boxes, "conf")
                    else []
                )
                annotated_frame = frame.copy()
                self.track_drones(
                    boxes, track_ids, conf_levels, annotated_frame, toNameSpace
                )
                _, buffer = cv2.imencode(".jpg", annotated_frame)
                frame_base64 = base64.b64encode(buffer.tobytes()).decode("utf-8")
                socket.emit(
                    "video_chunk",
                    {
                        "frame": frame_base64,
                        "track_ids": track_ids,
                        "conf_levels": conf_levels,
                        "baseName": baseName,
                        "fps": frame_rate,
                    },
                    namespace=toNameSpace,
                )
                # socket.emit('video_chunk', frame_base64)
                if cv2.waitKey(1) & 0xFF == ord("q"):
                    break
            # else:
            #     break

        cap.release()
        # cv2.destroyAllWindows()
        print("Amount of detected drones:", self.amount_detected)


# Usage:
# video_path = rf"C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads\video (1080p).mp4"
# video_name=rf'uploads\video (1080p).mp4'
# drone_tracker = DroneTracker(video_path,video_name,'659a9427de71a9317a8d0ae0')
# drone_tracker.track_video()

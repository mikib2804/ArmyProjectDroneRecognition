from collections import defaultdict
import cv2
import numpy as np
from ultralytics import YOLO
import os

class DroneTracker:
    def __init__(self,video_path,fileId):
        self.model_path = os.path.join('runs', 'detect', 'train', 'weights', 'best.pt')
        self.model=YOLO(self.model_path)
        self.fileId=fileId
        self.cap = cv2.VideoCapture(video_path)
        self.track_history = defaultdict(lambda: [])
        self.class_names = []
        self.amount_detected = 0
        self.speed = 0
        
    def calcSpeed(self,track):
        if len(track) > 1:
            dx = track[-1][0] - track[-2][0]
            dy = track[-1][1] - track[-2][1]
            distance = np.sqrt(dx**2 + dy**2)
            time_elapsed = 1
            speed = distance / time_elapsed
            speed = round(self.speed, 2)
            return speed
    
    def getDroneAmount(self,amount_detected,track_id):
        return max(amount_detected, track_id)
    
    def track_drones(self,boxes,track_ids,conf_levels,annotated_frame):
        for box, track_id, conf_level, obj_class in zip(boxes, track_ids, conf_levels, self.class_names):
            x, y, w, h = box
            self.amount_detected = self.getDroneAmount(self.amount_detected, track_id)
            track = self.track_history[track_id]
            track.append((float(x), float(y)))  # x, y center point

            self.speed=self.calcSpeed(track)
            
            color = (255, 0, 0)
            cv2.rectangle(annotated_frame, (int(x - w / 2), int(y - h / 2)), (int(x + w / 2), int(y + h / 2)), color, thickness=2)
            label = f"Class: {obj_class}, Confidence: {(conf_level*100):.3f}%"
            cv2.putText(annotated_frame, label, (int(x - w / 2), int(y - h / 2) - 25), cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, thickness=2)
            cv2.putText(annotated_frame, f"ID: {track_id}, Speed: {self.speed} units/frame", (int(x - w / 2), int(y - h / 2) - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, thickness=2)
            if len(track) > 40:
                track.pop(0)
            
            points = np.hstack(track).astype(np.int32).reshape((-1, 1, 2))
            cv2.polylines(annotated_frame, [points], isClosed=False, color=(0, 0, 254), thickness=5)

        cv2.imshow("YOLOv8 Tracking", annotated_frame)
    
    def track_video(self):
        while self.cap.isOpened():
            success, frame = self.cap.read()
            frame_rate = self.cap.get(cv2.CAP_PROP_FPS)
            if success:
                results = self.model.track(frame, persist=True)
                boxes = results[0].boxes.xywh.cpu()
                track_ids = results[0].boxes.id.int().cpu().tolist()
                self.class_names.append(results[0].names[0])
                conf_levels = results[0].boxes.conf.cpu().tolist() if hasattr(results[0].boxes, 'conf') else []
                annotated_frame = frame.copy()
                self.track_drones(boxes,track_ids,conf_levels,annotated_frame)
                if cv2.waitKey(1) & 0xFF == ord("q"):
                    break
            else:
                break

        self.cap.release()
        cv2.destroyAllWindows()
        print('Amount of detected drones:', self.amount_detected)

# Usage:
model_path = os.path.join('runs', 'detect', 'train', 'weights', 'best.pt')
video_path = rf"C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads\video (1080p).mp4"

drone_tracker = DroneTracker(model_path, video_path)
drone_tracker.track_drones()

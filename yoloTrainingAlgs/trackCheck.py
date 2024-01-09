from collections import defaultdict

import cv2
import numpy as np
import torch
import array
from ultralytics import YOLO
import os
# Load the YOLOv8 model

model_path = os.path.join('runs', 'detect', 'train', 'weights', 'best.pt')
model=YOLO(model_path)

# Open the video file
video_path = rf"C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads\video (1080p).mp4"
cap = cv2.VideoCapture(video_path)

# Store the track history
track_history = defaultdict(lambda: [])
classNames=[]
amountdetected=0
# Loop through the video frames
while cap.isOpened():
    # Read a frame from the video
    success, frame = cap.read()

    if success:
        # Run YOLOv8 tracking on the frame, persisting tracks between frames
        results = model.track(frame, persist=True)
        
        boxes = results[0].boxes.xywh.cpu()
        track_ids = results[0].boxes.id.int().cpu().tolist()
        classNames.append(results[0].names[0])
        
        confLevels = results[0].boxes.conf.cpu().tolist() if hasattr(results[0].boxes, 'conf') else []
        annotated_frame = frame.copy()
        # Plot the tracks
        for box, track_id,confLevel,obj_class in zip(boxes, track_ids,confLevels,classNames):   
            x, y, w, h = box
            amountdetected=max(amountdetected,track_id)
            color = (255,0,0)  # Define a specific color (BGR format)
            cv2.rectangle(annotated_frame, (int(x - w / 2), int(y - h / 2)), (int(x + w / 2), int(y + h / 2)), color, thickness=2)
            label = f"Class: {obj_class}, Confidence: {(confLevel*100):.3f}%"
            cv2.putText(annotated_frame, label, (int(x - w / 2), int(y - h / 2) - 25), cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, thickness=2)
            cv2.putText(annotated_frame, f"ID: {track_id}", (int(x - w / 2), int(y - h / 2) - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, thickness=2)
            track = track_history[track_id]
            track.append((float(x), float(y)))  # x, y center point
            if len(track) > 40:  # retain 90 tracks for 90 frames
                track.pop(0)
            # Draw the tracking lines
            points = np.hstack(track).astype(np.int32).reshape((-1, 1, 2))#the values within the reshape function determine the new shape of the array that's being manipulated.
            cv2.polylines(annotated_frame, [points], isClosed=False, color=(0, 0,254), thickness=5)

        # Display the annotated frame
        cv2.imshow("YOLOv8 Tracking", annotated_frame)

        # Break the loop if 'q' is pressed
        if cv2.waitKey(1) & 0xFF == ord("q"):
            break
    else:
        
        # Break the loop if the end of the video is reached
        break

# Release the video capture object and close the display window
cap.release()
cv2.destroyAllWindows()
print('amount of detected drones: ',amountdetected)

#from ultralytics import YOLO
import os
import numpy as np




import tensorflow.compat.v1 as tf 
print(tf.__version__)
#tf.enable_eager_execution(tf.ConfigProto(log_device_placement=True)) 

#print(tf.add([1.0, 2.0], [3.0, 4.0])) 

gpus = tf.config.experimental.list_physical_devices('GPU')
for gpu in gpus:
    print("Name:", gpu.name, "  Type:", gpu.device_type)
    
physical_devices = tf.config.experimental.list_physical_devices('GPU')
print(physical_devices)
if len(physical_devices) > 0:
    print('hello')
#    tf.config.experimental.set_memory_growth(physical_devices[0], True)
#model_path = os.path.join('runs', 'detect', 'train', 'weights', 'best.pt')
#model=YOLO(model_path)
#results=model.predict(source='0',show=True,save=True,conf=0.5)
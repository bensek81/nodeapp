55

Tue Oct 12 2021 11:27:31 GMT+0000 (temps universel coordonné)

 Convert a Video in python to individual Frames

import cv2 vidcap = cv2.VideoCapture('big_buck_bunny_720p_5mb.mp4') success, image = vidcap.read() count = 0
while success: cv2.imwrite("frame%d.jpg" % count, image) # save frame as JPEG file success, image = vidcap.read() print('Read a new frame: ', success) count += 1


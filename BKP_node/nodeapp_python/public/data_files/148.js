148

Tue Oct 12 2021 11:27:41 GMT+0000 (temps universel coordonné)

 Module 'cv2' has no 'imread' member

(1) open palette on VS Code(use specifies command): CTRL + Shift + P(2) then select "Preferences: Open Settings (JSON)"
option in the palette dropdown(3) then add the following line in the opened "settings.json"
file "python.linting.pylintArgs": ["--generate-members"]
from cv2
import cv2


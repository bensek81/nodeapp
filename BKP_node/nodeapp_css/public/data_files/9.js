9

Tue Oct 12 2021 11:49:57 GMT+0000 (temps universel coordonné)

 'pip' is not recognized as an internal or external command

py - m pip install[packagename]
import os
import sys pipPath = f '{os.path.dirname(sys.executable)}\\Scripts'
os.system(f 'setx PATH "%PATH%;{pipPath}"')
python - m pip install[packagename]
setx PATH "%PATH%;C:\Python34\Scripts"
Did you add python to PATH when you downloaded it ? If not, redownload it and make sure you tick the box that says 'add Python to PATH'.
C: \Users\ YOUR_USERNAME\ AppData\ Local\ Programs\ Python\ Python36\ Scripts


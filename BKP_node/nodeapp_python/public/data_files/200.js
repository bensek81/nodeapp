200

Tue Oct 12 2021 11:27:47 GMT+0000 (temps universel coordonné)

 RuntimeError: error in LoadLibraryA

Try this workground: run the following code after
import torch(should be fixed in 1.5): import ctypes ctypes.cdll.LoadLibrary('caffe2_nvrtc.dll')


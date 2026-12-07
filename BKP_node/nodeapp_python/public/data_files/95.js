95

Tue Oct 12 2021 11:27:36 GMT+0000 (temps universel coordonné)

 How to make an simple python client

import time
import sys
import socket
import os s = socket.socket() host = "User-PC"
port = 8080 s.connect((host, port)) print("") print("connected to server") print("")


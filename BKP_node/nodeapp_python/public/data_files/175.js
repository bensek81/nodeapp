175

Tue Oct 12 2021 11:27:44 GMT+0000 (temps universel coordonné)

 Presskeys in python

# in command prompt, type "pip install pynput"
to install pynput.from pynput.keyboard
import Key, Controller keyboard = Controller() key = "a"
keyboard.press(key) keyboard.release(key)
import pyautogui # Holds down the alt key pyautogui.keyDown("alt") # Presses the tab key once pyautogui.press("tab") # Lets go of the alt key pyautogui.keyUp("alt")


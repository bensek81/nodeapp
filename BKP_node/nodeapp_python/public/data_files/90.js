90

Tue Oct 12 2021 11:27:35 GMT+0000 (temps universel coordonné)

 How to copy any text using python

from tkinter
import Tk def Copy(txt): r = Tk() r.withdraw() r.clipboard_clear() r.clipboard_append(str(txt)) r.update() # now it stays on the clipboard after the window is closed r.destroy() Copy("It Works")
import pyperclip pyperclip.copy('The text to be copied to the clipboard.') spam = pyperclip.paste()


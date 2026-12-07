97

Tue Oct 12 2021 11:27:36 GMT+0000 (temps universel coordonné)

 How to open dialog box to select folder in python

>>> from tkinter
import Tk, filedialog >>> >>> root = Tk() # pointing root to Tk() to use it as Tk() in program. >>> root.withdraw() # Hides small tkinter window.
'' >>> root.attributes('-topmost', True) # Opened windows will be active.above all windows despite of selection.
'' >>> open_file = filedialog.askdirectory() # Returns opened path as str >>> print(open_file) C: /Users/User / Music >>>


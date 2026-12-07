==============================
 javascript keypress backspace not working  
==============================
Try "onkeydown" instead of "onkeypress".  KeyPress event is invoked only for character (printable) keys,  KeyDown event is raised for all including nonprintable such as Control,  Shift, Alt, BackSpace, etc.
  
==============================
2419 at  Tue Oct 12 2021 13:30:14 GMT+0100 (GMT+01:00)
==============================

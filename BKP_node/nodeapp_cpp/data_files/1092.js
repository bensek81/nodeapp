1092

Mon Oct 04 2021 19:26:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript keypress backspace not working  ?

Try "onkeydown"
instead of "onkeypress".KeyPress event is invoked only
for character(printable) keys, KeyDown event is raised
for all including nonprintable such as Control, Shift, Alt, BackSpace, etc.


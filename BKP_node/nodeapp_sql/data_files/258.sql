258

Tue Oct 12 2021 10:53:59 GMT+0100 (GMT+01:00)

 ValueError: A string literal cannot contain NUL (0x00) characters.

s.decode("utf-8", errors = "replace").replace("\x00", "\uFFFD")


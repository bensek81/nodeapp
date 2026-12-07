46

Tue Oct 12 2021 11:27:30 GMT+0000 (temps universel coordonné)

 AttributeError: module 'urllib' has no attribute 'URLopener'

import urllib.request with urllib.request.urlopen("http://www.python.org") as url: s = url.read() # I 'm guessing this would output the html source code ?     print(s)


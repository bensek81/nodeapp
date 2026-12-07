1473

Fri Oct 15 2021 11:22:24 GMT+0100 (GMT+01:00)

 python demo regex search

import re

txt = "The rain in Spain"
x = re.search("\s", txt)

print("The first white-space character is located in position:", x.start())


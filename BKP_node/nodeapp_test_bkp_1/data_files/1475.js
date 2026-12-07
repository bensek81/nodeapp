1475

Fri Oct 15 2021 11:22:24 GMT+0100 (GMT+01:00)

 python demo regex sub

import re

#Replace all white - space characters with the digit "9":

    txt = "The rain in Spain"
x = re.sub("\s", "9", txt)
print(x)


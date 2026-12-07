1374

Fri Oct 15 2021 11:22:14 GMT+0100 (GMT+01:00)

 python demo json

import json

# some JSON:
    x = '{ "name":"John", "age":30, "city":"New York"}'

# parse x:
    y = json.loads(x)

# the result is a Python dictionary:
    print(y["age"])


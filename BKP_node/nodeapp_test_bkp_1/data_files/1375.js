1375

Fri Oct 15 2021 11:22:14 GMT+0100 (GMT+01:00)

 python demo json from python

import json

# a Python object(dict):
    x = {
        "name": "John",
        "age": 30,
        "city": "New York"
    }

# convert into JSON:
    y = json.dumps(x)

# the result is a JSON string:
    print(y)


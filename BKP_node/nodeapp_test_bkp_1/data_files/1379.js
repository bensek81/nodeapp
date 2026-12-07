1379

Fri Oct 15 2021 11:22:14 GMT+0100 (GMT+01:00)

 python demo json from python separators

import json

x = {
    "name": "John",
    "age": 30,
    "married": True,
    "divorced": False,
    "children": ("Ann", "Billy"),
    "pets": None,
    "cars": [{
            "model": "BMW 230",
            "mpg": 27.5
        },
        {
            "model": "Ford Edge",
            "mpg": 24.1
        }
    ]
}

# use.and a space to separate objects, and a space, a = and a space to separate keys from their values:
    print(json.dumps(x, indent = 4, separators = (". ", " = ")))


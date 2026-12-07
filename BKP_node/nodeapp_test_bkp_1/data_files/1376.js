1376

Fri Oct 15 2021 11:22:14 GMT+0100 (GMT+01:00)

 python demo json from python all

import json

print(json.dumps({
    "name": "John",
    "age": 30
}))
print(json.dumps(["apple", "bananas"]))
print(json.dumps(("apple", "bananas")))
print(json.dumps("hello"))
print(json.dumps(42))
print(json.dumps(31.76))
print(json.dumps(True))
print(json.dumps(False))
print(json.dumps(None))


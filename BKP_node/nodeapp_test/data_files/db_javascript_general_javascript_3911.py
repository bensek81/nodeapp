==============================
 python json string to object  
==============================
import json  x =  '{ "name":"John", "age":30, "city":"New York"}' y = json.loads(x)  print(y["age"]) 
# a Python object (dict): x = {   "name": "John",   "age": 30,   "city": "New York" }  # convert into JSON: y = json.dumps(x)
  
==============================
3911 at  Tue Oct 12 2021 13:32:47 GMT+0100 (GMT+01:00)
==============================

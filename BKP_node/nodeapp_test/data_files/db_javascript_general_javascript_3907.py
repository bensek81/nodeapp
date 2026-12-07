==============================
 python dictionary to json  
==============================
import json with open('result.json', 'w') as fp:     json.dump(sample, fp)
import json  appDict = {   'name': 'messenger',   'playstore': True,   'company': 'Facebook',   'price': 100 } app_json = json.dumps(appDict) print(app_json)
import json    # Data to be written dictionary ={      "A": 5,      "B": "guys",    }  # Serializing json json_object = json.dumps(dictionary, indent = 4)    print(json_object) # Output {     "A": 5,     "B": "guys", }
# app.py  import json  appDict = {   'name': 'messenger',   'playstore': True,   'company': 'Facebook',   'price': 100 } app_json = json.dumps(appDict) print(app_json)
import json  json.dumps(['foo', {'bar': ('baz', None, 1.0, 2)}]) '["foo", {"bar": ["baz", null, 1.0, 2]}]'  print(json.dumps({"c": 0, "b": 0, "a": 0}, sort_keys=True)) {"a": 0, "b": 0, "c": 0} 
import json   # with json.loads   (string) info = '{"name": "Dave","City": "NY"}' res = json.loads(info) print(res)  print("Datatype of the serialized JSON data : " + str(type(res))) #>>> {'name': 'Dave', 'City': 'NY'} #>>> Datatype of the serialized JSON data : <class 'dict'>  # with json load  (file) info = open('data.json',) res = json.load(info) print(res) print("Datatype after deserialization : " + str(type(res))) #>>> {'name': 'Dave', 'City': 'NY'} #>>> Datatype of the serialized JSON data : <class 'dict'>
  
==============================
3907 at  Tue Oct 12 2021 13:32:47 GMT+0100 (GMT+01:00)
==============================

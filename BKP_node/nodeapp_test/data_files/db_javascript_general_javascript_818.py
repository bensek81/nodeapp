==============================
 convert dict to json python  
==============================
import json with open('result.json', 'w') as fp:     json.dump(sample, fp)
import json  appDict = {   'name': 'messenger',   'playstore': True,   'company': 'Facebook',   'price': 100 } app_json = json.dumps(appDict) print(app_json)
import json    # Data to be written dictionary ={      "A": 5,      "B": "guys",    }  # Serializing json json_object = json.dumps(dictionary, indent = 4)    print(json_object) # Output {     "A": 5,     "B": "guys", }
# app.py  import json  appDict = {   'name': 'messenger',   'playstore': True,   'company': 'Facebook',   'price': 100 } app_json = json.dumps(appDict) print(app_json)
import json   # with json.loads   (string) info = '{"name": "Dave","City": "NY"}' res = json.loads(info) print(res)  print("Datatype of the serialized JSON data : " + str(type(res))) #>>> {'name': 'Dave', 'City': 'NY'} #>>> Datatype of the serialized JSON data : <class 'dict'>  # with json load  (file) info = open('data.json',) res = json.load(info) print(res) print("Datatype after deserialization : " + str(type(res))) #>>> {'name': 'Dave', 'City': 'NY'} #>>> Datatype of the serialized JSON data : <class 'dict'>
  
==============================
818 at  Tue Oct 12 2021 13:27:27 GMT+0100 (GMT+01:00)
==============================

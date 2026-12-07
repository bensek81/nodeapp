==============================
 load json  
==============================
import json  with open('data.txt') as json_file:     data = json.load(json_file)
# Python program to read  # json file        import json     # Opening JSON file  f = open('data.json',)     # returns JSON object as   # a dictionary  data = json.load(f)     # Iterating through the json  # list  for i in data['emp_details']:      print(i)     # Closing file  f.close()  
import json  with open('jsonfile.json', 'r') as f: 	data = json.load(f)
 import json  with open('path_to_file/person.json') as f:   data = json.load(f)
>>> import json >>> data = {'item': 'Beer', 'cost':'&pound;4.00'} >>> jstr = json.dumps(data, indent=4) >>> print(jstr) {     "item": "Beer",     "cost": "\u00a34.00" } 
 import json  with open('path_to_file/person.json') as f:   data = json.load(f)  # Output: {'name': 'Bob', 'languages': ['English', 'Fench']} print(data) 
  
==============================
3476 at  Tue Oct 12 2021 13:32:03 GMT+0100 (GMT+01:00)
==============================

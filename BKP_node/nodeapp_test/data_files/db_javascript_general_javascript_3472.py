==============================
 load.json  
==============================
import json  with open('data.txt') as json_file:     data = json.load(json_file)
{ 	"values": [ 		"init:load" 	] }
import json  with open('path_to_file/person.json') as f:   data = json.load(f) print(data)  flx = json.dumps(data, ensure_ascii=False, indent=4) print(flx)
 import json  with open('path_to_file/person.json') as f:   data = json.load(f)
 import json  with open('path_to_file/person.json') as f:   data = json.load(f)  # Output: {'name': 'Bob', 'languages': ['English', 'Fench']} print(data) 
  
==============================
3472 at  Tue Oct 12 2021 13:32:02 GMT+0100 (GMT+01:00)
==============================

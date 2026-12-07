==============================
 open json file python  
==============================
import json  with open('path_to_file/person.json') as f:   data = json.load(f)  print(data)
import json  data = {"key": "value"}  with open('data.json', 'w') as jsonfile:     json.dump(data, jsonfile) 
import json  with open('data.txt') as json_file:     data = json.load(json_file)
import json  with open('file_to_load.json', 'r') as file:   data = json.load(file)
import json  data = {} data['people'] = [] data['people'].append({     'name': 'Scott',     'website': 'stackabuse.com',     'from': 'Nebraska' }) data['people'].append({     'name': 'Larry',     'website': 'google.com',     'from': 'Michigan' }) data['people'].append({     'name': 'Tim',     'website': 'apple.com',     'from': 'Alabama' })  with open('data.txt', 'w') as outfile:     json.dump(data, outfile) 
import json  data = {}  with open('data.txt', 'w') as outfile:     json.dump(data, outfile) 
  
==============================
3807 at  Tue Oct 12 2021 13:32:37 GMT+0100 (GMT+01:00)
==============================

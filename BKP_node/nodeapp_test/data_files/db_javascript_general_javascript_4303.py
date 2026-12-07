==============================
 save json file python  
==============================
with open('output.json', 'w') as outfile:     json.dump(data, outfile)
import json  data = {"key": "value"}  with open('data.json', 'w') as jsonfile:     json.dump(data, jsonfile) 
import json  with open('data.txt') as json_file:     data = json.load(json_file)
import json with open('data.json', 'w') as f:     json.dump(data, f)
with open('data.txt', 'w') as outfile:     json.dump(data, outfile)
import json  with open('file_to_load.json', 'r') as file:   data = json.load(file)
  
==============================
4303 at  Tue Oct 12 2021 13:33:26 GMT+0100 (GMT+01:00)
==============================

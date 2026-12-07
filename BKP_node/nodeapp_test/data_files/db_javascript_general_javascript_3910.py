==============================
 python json save to file  
==============================
with open('output.json', 'w') as outfile:     json.dump(data, outfile)
import json  data = {"key": "value"}  with open('data.json', 'w') as jsonfile:     json.dump(data, jsonfile) 
with open('data.txt', 'w') as outfile:     json.dump(data, outfile)
  
==============================
3910 at  Tue Oct 12 2021 13:32:47 GMT+0100 (GMT+01:00)
==============================

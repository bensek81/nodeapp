==============================
 python print pretty json  
==============================
 import json  json_data = '[{"ID":10,"Name":"Pankaj","Role":"CEO"},' \             '{"ID":20,"Name":"David Lee","Role":"Editor"}]'  json_object = json.loads(json_data)  json_formatted_str = json.dumps(json_object, indent=2)  print(json_formatted_str) 
print(json.dumps(dict, indent=4))
json.dumps(x, indent=4)
python3 -m json.tool unformatted.json > formatted.json
  
==============================
3913 at  Tue Oct 12 2021 13:32:47 GMT+0100 (GMT+01:00)
==============================

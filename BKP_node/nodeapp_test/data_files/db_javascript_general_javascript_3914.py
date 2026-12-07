==============================
 python request text to dict  
==============================
import json import requests  response = requests.get(...) json_data = json.loads(response.text)
  
==============================
3914 at  Tue Oct 12 2021 13:32:47 GMT+0100 (GMT+01:00)
==============================

==============================
 write dict to json python  
==============================
import json with open('result.json', 'w') as fp:     json.dump(sample, fp)
import json  with open('data.json', 'w') as fp:     json.dump(data, fp)
import json    # Data to be written dictionary ={      "A": 5,      "B": "guys",    }  # Serializing json json_object = json.dumps(dictionary, indent = 4)    print(json_object) # Output {     "A": 5,     "B": "guys", }
  
==============================
4756 at  Tue Oct 12 2021 13:34:15 GMT+0100 (GMT+01:00)
==============================

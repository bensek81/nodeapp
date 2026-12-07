==============================
 python json dump format  
==============================
>>> import json >>> >>> your_json = '["foo", {"bar":["baz", null, 1.0, 2]}]' >>> parsed = json.loads(your_json) >>> print(json.dumps(parsed, indent=4, sort_keys=True)) [     "foo",      {         "bar": [             "baz",              null,              1.0,              2         ]     } ] 
  
==============================
3908 at  Tue Oct 12 2021 13:32:47 GMT+0100 (GMT+01:00)
==============================

==============================
 beautify json python  
==============================
>>> import json >>> print json.dumps({'4': 5, '6': 7}, sort_keys=True, indent=4) {     "4": 5,     "6": 7 }
python3 -m json.tool unformatted.json > formatted.json
  
==============================
544 at  Tue Oct 12 2021 13:26:57 GMT+0100 (GMT+01:00)
==============================

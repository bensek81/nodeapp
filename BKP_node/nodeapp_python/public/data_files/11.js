11

Tue Oct 12 2021 11:27:26 GMT+0000 (temps universel coordonné)

 , in <genexpr> if not all (key in json for key in transaction keys): TypeError: argument of type 'NoneType' is not iterable

try: js = json.loads(str(data)) except: js = None print("TRACE: js=", js) if 'status' not in js or js['status'] != 'OK':


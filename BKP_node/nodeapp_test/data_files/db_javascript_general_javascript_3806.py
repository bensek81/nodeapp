==============================
 open json file in current directory python  
==============================
import os script_dir = os.path.dirname(__file__) file_path = os.path.join(script_dir, 'relative/path/to/file.json') with open(file_path, 'r') as fi:     pass
  
==============================
3806 at  Tue Oct 12 2021 13:32:37 GMT+0100 (GMT+01:00)
==============================

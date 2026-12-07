3388

Tue Oct 12 2021 10:59:20 GMT+0100 (GMT+01:00)

 pyodbc connect to sql server

import pyodbc # Some other example server
values
  are # server = 'localhost\sqlexpress' # for a named instance # server = 'myserver,port' # to specify an alternate port server = 'tcp:myserver.database.windows.net' database = 'mydb' username = 'myusername' password = 'mypassword' cnxn = pyodbc.connect(
    'DRIVER={ODBC Driver 17 for SQL Server};SERVER=' + server + ';DATABASE=' + database + ';UID=' + username + ';PWD=' + password
  ) cursor = cnxn.cursor() with pyodbc.connect(conx_string) as conx: cursor = conx.cursor() cursor.execute(query) data = cursor.fetchall() conn = pyodbc.connect(
    'DRIVER={ODBC Driver 17 for SQL Server};SERVER=test;DATABASE=test;UID=user;PWD=password'
  )


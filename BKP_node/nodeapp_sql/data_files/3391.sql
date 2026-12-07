3391

Tue Oct 12 2021 10:59:21 GMT+0100 (GMT+01:00)

 python and mysql connectivity

import mysql.connector mydb = mysql.connector.connect(
  host = "localhost",
  user = "yourusername",
  password = "yourpassword",
  port = 8888,
  # for Mamp users database = 'whatever db you want'
) print(mydb) import pymysql # # # # # # # # # # # # # # # CONFIGURE THIS # # # # # # # # # # # # # # # # # # # # Open database connection db = pymysql.connect(
  "database_host",
  "username",
  "password",
  "database_name"
) # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # # prepare a cursor object using cursor() method cursor = db.cursor() # execute SQL query using execute() method.cursor.execute("SELECT VERSION()") # Fetch a single row using fetchone() method.data = cursor.fetchone() print ("Database version : {0}".format(data)) # disconnect
from
  server db.close()
from
  sqlalchemy import types,
  create_engine import pymysql try: conn = create_engine('mysql+pymysql://user:pass@IP/database_name') print("MySQL Connection Sucessfull!!!!!!!!!!!")
except
Exception as err: print("MySQL Connection Failed !!!!!!!!!!!") print(err)


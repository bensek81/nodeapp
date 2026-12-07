1270

Tue Oct 12 2021 10:55:43 GMT+0100 (GMT+01:00)

 how to connect to mysql database in python

import mysql.connector cnx = mysql.connector.connect(
  user = 'scott',
  password = 'password',
  host = '127.0.0.1',
  database = 'employees'
) cnx.close() import mysql.connector mydb = mysql.connector.connect(
  host = "localhost",
  user = "yourusername",
  password = "yourpassword",
  port = 8888,
  # for Mamp users database = 'whatever db you want'
) print(mydb)
from
  sqlalchemy import types,
  create_engine import pymysql try: conn = create_engine('mysql+pymysql://user:pass@IP/database_name') print("MySQL Connection Sucessfull!!!!!!!!!!!")
except
Exception as err: print("MySQL Connection Failed !!!!!!!!!!!") print(err)


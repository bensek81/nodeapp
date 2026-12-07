564

Tue Oct 12 2021 10:54:31 GMT+0100 (GMT+01:00)

 connect python to mysql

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
) print(mydb) import pymysql.cursors import pymysql # Connect to the database connection = pymysql.connect(
  host = 'localhost',
  user = 'user',
  password = 'passwd',
  db = 'db',
  charset = 'utf8mb4',
  cursorclass = pymysql.cursors.DictCursor
) try: with connection.cursor() as cursor: # Create a new record sql = "INSERT INTO `users` (`email`, `password`) VALUES (%s, %s)" cursor.execute(sql, ('webmaster@python.org', 'very-secret')) # connection is not autocommit by default.So you must commit to save # your changes.connection.commit() with connection.cursor() as cursor: # Read a single record sql = "SELECT `id`, `password` FROM `users` WHERE `email`=%s" cursor.execute(sql, ('webmaster@python.org',)) result = cursor.fetchone() print(result) finally: connection.close()
from
  sqlalchemy import types,
  create_engine import pymysql try: conn = create_engine('mysql+pymysql://user:pass@IP/database_name') print("MySQL Connection Sucessfull!!!!!!!!!!!")
except
Exception as err: print("MySQL Connection Failed !!!!!!!!!!!") print(err)


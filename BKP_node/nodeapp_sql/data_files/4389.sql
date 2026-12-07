4389

Tue Oct 12 2021 11:01:03 GMT+0100 (GMT+01:00)

 sqlite install python

pip install pysqlite3 pip install db - sqlite3 pip install sqlite import sqlite3 as lite import sys try: con = lite.connect('products.db') cur = con.cursor() cur.execute(
  "CREATE TABLE drinks(Id INTEGER PRIMARY KEY AUTOINCREMENT, Name TEXT, Price REAL)"
) cur.execute(
  "CREATE TABLE fruits(Id INTEGER PRIMARY KEY AUTOINCREMENT, Name TEXT, Price REAL)"
) con.commit()
except
e: if con: con.rollback() print("Unexpected error %s:" % e.args [ 0 ]) sys.exit(1) finally: if con: con.close() # ! / usr / bin / python import sqlite3 conn = sqlite3.connect('test.db') print "Opened database successfully";
from
  sqlalchemy import create_engineengine = create_engine('sqlite:///:memory:') dff.to_sql('mySQLtable', con = engine) sqldf = pd.read_sql('mySQLtable', con = engine) sqldf


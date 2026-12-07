1696

Tue Oct 12 2021 10:56:28 GMT+0100 (GMT+01:00)

 is sqlite installed as part of python3

import sqlite3 conn = sqlite3.connect('example.db') c = conn.cursor() # Create table c.execute(
  '''CREATE TABLE stocks              (date text, trans text, symbol text, qty real, price real)'''
) # Insert a row of data c.execute(
  "INSERT INTO stocks VALUES ('2006-01-05','BUY','RHAT',100,35.14)"
) # Save (commit) the changes conn.commit() # We can also close the connection if we are done with it.# Just be sure any changes have been committed
or they will be lost.conn.close()


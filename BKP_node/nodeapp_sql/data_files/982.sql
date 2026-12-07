982

Tue Oct 12 2021 10:55:14 GMT+0100 (GMT+01:00)

 execut sql python

# connect database
and create cursor here import sqlite3 conn = sqlite3.connect('File.Name') cur = conn.cursor() # statement to be executed cur.execute("""SELECT COL_NAME FROM TABLE_NAME LIMIT 5;""").fetchall()


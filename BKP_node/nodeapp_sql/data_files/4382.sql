4382

Tue Oct 12 2021 11:01:02 GMT+0100 (GMT+01:00)

 sqlite drop table

# SQLite - > DROP TABLE table_name DROP TABLE IF EXISTS table_name import sqlite3 db = "./db.sqlite3" conn = sqlite3.connect(db) conn.execute("DROP TABLE paintshop_category") conn.commit() conn.close() print('success')


1523

Tue Oct 12 2021 10:56:11 GMT+0100 (GMT+01:00)

 how to transfer pandas datafra,e to sqlite

import sqlite3 as db # Create your connection.conn = db.connect('connection_name') df.to_sql(name = 'table_name', con = conn)


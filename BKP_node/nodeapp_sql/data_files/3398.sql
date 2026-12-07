3398

Tue Oct 12 2021 10:59:22 GMT+0100 (GMT+01:00)

 python mysql show databases

import mysql.connector conn = mysql.connector.connect (
  user = 'user',
  password = 'password',
  host = 'server_address',
  buffered = True
) cursor = conn.cursor() databases = ("show databases") cursor.execute(databases) for (databases) in cursor: print databases [ 0 ]


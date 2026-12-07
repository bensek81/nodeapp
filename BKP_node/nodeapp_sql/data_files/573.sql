573

Tue Oct 12 2021 10:54:32 GMT+0100 (GMT+01:00)

 connect to mysql workbench python

Press CTRL + C to copy import mysql.connector
from
  mysql.connector import errorcode try: cnx = mysql.connector.connect(user = 'scott', database = 'employ')
except
mysql.connector.Error as err: if err.errno = = errorcode.ER_ACCESS_DENIED_ERROR: print(
  "Something is wrong with your user name or password"
) elif err.errno = = errorcode.ER_BAD_DB_ERROR: print("Database does not exist")
else: print(err)
else: cnx.close()


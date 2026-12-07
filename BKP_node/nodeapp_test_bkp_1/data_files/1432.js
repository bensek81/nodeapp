1432

Fri Oct 15 2021 11:22:19 GMT+0100 (GMT+01:00)

 python demo mysql connection

import mysql.connector

mydb = mysql.connector.connect(
    host = "localhost",
    user = "myusername",
    password = "mypassword"
)

print(mydb)


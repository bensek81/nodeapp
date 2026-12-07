1453

Fri Oct 15 2021 11:22:22 GMT+0100 (GMT+01:00)

 python demo mysql show tables

import mysql.connector

mydb = mysql.connector.connect(
    host = "localhost",
    user = "myusername",
    password = "mypassword",
    database = "mydatabase"
)

mycursor = mydb.cursor()

mycursor.execute("SHOW TABLES")

for x in mycursor:
    print(x)


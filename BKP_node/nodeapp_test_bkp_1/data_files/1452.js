1452

Fri Oct 15 2021 11:22:22 GMT+0100 (GMT+01:00)

 python demo mysql show databases

import mysql.connector

mydb = mysql.connector.connect(
    host = "localhost",
    user = "myusername",
    password = "mypassword"
)

mycursor = mydb.cursor()

mycursor.execute("SHOW DATABASES")

for x in mycursor:
    print(x)


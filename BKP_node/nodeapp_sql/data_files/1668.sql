1668

Tue Oct 12 2021 10:56:25 GMT+0100 (GMT+01:00)

 install mysqldump

# Syntax mysqldump - u [ username ] - p [ database - to - dump ] > [ database - to - receive ] # Pipe it ! Exporting DB
from
  external host mysqldump - u [ username ] - P [ port ] - h [ host ] [ database - to - dump ] | mysql - u root - h 127.0.0.1 [ database - to - receive ] # Export specific tables by typing the name after the targeted DB mysqldump - u [ username ] - P [ port ] - h [ host ] [ database - to - dump ] [ tabl1 ] [ table2 ] [ table3 ] | mysql - u root - h 127.0.0.1 [ database - to - receive ] # Mysql sudo apt - get install mysql - client # MariaDB sudo apt - get install mariadb - clients Press CTRL + C to copy shell > mysqldump --databases db1 db2 db3 > dump.sql
  mysqldump - u [ username ] - p [ database - to - dump ] > filename(e.g.dump.sql) #
  or sudo mysql database_name > filename mysqldump - u [ username ] - p [ database - to - dump ] > [ database - to - receive ].sql


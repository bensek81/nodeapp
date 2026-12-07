2542

Tue Oct 12 2021 10:57:53 GMT+0100 (GMT+01:00)

 mysqldump cli command

mysqldump - u username - p dbname > filename.sql # Syntax mysqldump - u [ username ] - p [ database - to - dump ] > [ database - to - receive ] # Pipe it ! Exporting DB
from
  external host mysqldump - u [ username ] - P [ port ] - h [ host ] [ database - to - dump ] | mysql - u root - h 127.0.0.1 [ database - to - receive ] # Export specific tables by typing the name after the targeted DB mysqldump - u [ username ] - P [ port ] - h [ host ] [ database - to - dump ] [ tabl1 ] [ table2 ] [ table3 ] | mysql - u root - h 127.0.0.1 [ database - to - receive ] Press CTRL + C to copy shell > mysqldump --databases db1 db2 db3 > dump.sql


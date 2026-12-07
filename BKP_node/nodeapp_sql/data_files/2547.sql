2547

Tue Oct 12 2021 10:57:53 GMT+0100 (GMT+01:00)

 mysqldump structure only

# Syntax mysqldump - u [ username ] - p [ database - to - dump ] > [ database - to - receive ] # Pipe it ! Exporting DB
from
  external host mysqldump - u [ username ] - P [ port ] - h [ host ] [ database - to - dump ] | mysql - u root - h 127.0.0.1 [ database - to - receive ] # Export specific tables by typing the name after the targeted DB mysqldump - u [ username ] - P [ port ] - h [ host ] [ database - to - dump ] [ tabl1 ] [ table2 ] [ table3 ] | mysql - u root - h 127.0.0.1 [ database - to - receive ] mysqldump --no-data -u someuser -p mydatabase


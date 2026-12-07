518

Tue Oct 12 2021 10:54:27 GMT+0100 (GMT+01:00)

 check mysql port

mysql - u root mysql > SHOW GLOBAL VARIABLES LIKE 'PORT';
# Default port is 3306 for MySQL lsof - n - P - i TCP - s TCP: LISTEN


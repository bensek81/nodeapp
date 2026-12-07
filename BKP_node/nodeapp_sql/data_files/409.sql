409

Tue Oct 12 2021 10:54:15 GMT+0100 (GMT+01:00)

 backup mysql schema only

mysqldump - u testuser - p --no-data testdb > /tmp/testdb_schema.sql  #Syntax: mysqldump -u [MYSQL_USER] -p --no-data [DB_NAME] > [OUTPUT_FILE]


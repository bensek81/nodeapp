2106

Tue Oct 12 2021 10:57:10 GMT+0100 (GMT+01:00)

 mysql dump database command line linux

mysqldump -u<user_name> -p<user_password> <database_name> > <file_name>.sql
#note by specifying -p flag without a password it'll prompt you for pass  DUMP: mysqldump -u username -p dbname --lock-tables=false > filename.sql  Import: mysql -u username -p dbname < filename.sql  Import external: mysql -h host -u username -p dbname < filename.sql 
mysql -u<user_name> -puser_password> <database_name> source /path/db.sql


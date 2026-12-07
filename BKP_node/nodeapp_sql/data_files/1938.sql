1938

Tue Oct 12 2021 10:56:52 GMT+0100 (GMT+01:00)

 mysql backup database

mysql - u [ user ] - p [ database_name ] < [ filename ].sql # Take backup of database mysqldump database > backup - file.sql;
# Restore database mysql database < backup - file.sql;
mysqldump db_name table_name > table_backup.sql mysqldump database_name > database_name.sql find.- name '*.sql' | awk '{ print "source",$0 }' | mysql --batc


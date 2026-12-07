2541

Tue Oct 12 2021 10:57:53 GMT+0100 (GMT+01:00)

 mysqldump 1 table only

#note by specifying -p flag without a password it'll prompt you for pass  #dump specific files to a SQL file mysqldump -u userHERE -p --lock-tables=false database_name table1 table2 table3 > mydb_tables.sql   #if you want to import a file into the data use this mysql -u userHERE -p database_name < file.sql
mysqldump -u <db_username> -h <db_host> -p db_name table_name > table_name.sql 
mysqldump db_name table_name > table_name.sql 
mysqldump db_name table_name --where="id > 1"


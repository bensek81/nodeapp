1939

Tue Oct 12 2021 10:56:52 GMT+0100 (GMT+01:00)

 mysql backup database command line

mysqldump - u < user_name > - p < user_password > < database_name > > < file_name >.sql # Take backup of database mysqldump database > backup - file.sql;
# Restore database mysql database < backup - file.sql;
mysqldump database_name > database_name.sql mysql - u < user_name > - puser_password > < database_name > source / path / db.sql


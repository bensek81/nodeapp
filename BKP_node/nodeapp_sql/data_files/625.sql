625

Tue Oct 12 2021 10:54:37 GMT+0100 (GMT+01:00)

 could not find driver (SQL: select * from information schema.tables where table schema = pics and table name = migrations and table type = 'BASE TABLE')

just uncomment;
extension = pdo_mysql.dll in the php.ini file;
extension = php_pdo_mysql.dll


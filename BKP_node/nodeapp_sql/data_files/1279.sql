1279

Tue Oct 12 2021 10:55:44 GMT+0100 (GMT+01:00)

 how to count number of columns in a table in sql server

-- Oracle SELECT count(*) FROM ALL_TAB_COLUMNS WHERE OWNER='owner_name'  	AND TABLE_NAME = 'table_name'; -- SQL Server / MySQL SELECT count(*) FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = 'schema_name'  	AND TABLE_NAME = 'table_name';


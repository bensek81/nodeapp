91

Tue Oct 12 2021 09:53:42 GMT+0000 (temps universel coordonné)

 Error Code: 1175. You are using safe update mode and you tried to update a table without a WHERE that uses a KEY column. To disable safe mode, toggle the option in Preferences -> SQL Editor and reconnect.

SET SQL_SAFE_UPDATES = 0;
UPDATE tablename SET columnname = 1;


103

Tue Oct 12 2021 09:53:43 GMT+0000 (temps universel coordonné)

 Find all triggers in database

SELECT name, is_instead_of_trigger FROM sys.triggers WHERE type = 'TR';


161

Tue Oct 12 2021 09:53:49 GMT+0000 (temps universel coordonné)

 MySQL query to get column names

SELECT `COLUMN_NAME`
FROM `INFORMATION_SCHEMA`.
`COLUMNS`
WHERE `TABLE_SCHEMA` = 'yourdatabasename'
AND `TABLE_NAME` = 'yourtablename';
SELECT table_name, column_name from information_schema.columns WHERE column_name LIKE '%column_name_to_search%';


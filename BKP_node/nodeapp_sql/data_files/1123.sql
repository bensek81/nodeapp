1123

Tue Oct 12 2021 10:55:28 GMT+0100 (GMT+01:00)

 get schema of table sql

SELECT
  ` table_schema `
FROM
  ` information_schema `.` tables `
WHERE
  ` table_name ` = 'whatever';


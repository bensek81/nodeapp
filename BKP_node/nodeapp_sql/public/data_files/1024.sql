1024

Tue Oct 12 2021 09:55:18 GMT+0000 (temps universel coordonné)

 find tables with column name in sql

SELECT
  *
FROM
  USER_TAB_COLUMNS
WHERE
  COLUMN_NAME = 'MY_COLUMN';
-- Connected user SELECT * FROM ALL_TAB_COLUMNS WHERE COLUMN_NAME = 'MY_COLUMN';	-- Other schemas SELECT * FROM DBA_TAB_COLUMNS WHERE COLUMN_NAME = 'MY_COLUMN';	-- All tables


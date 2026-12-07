3739

Tue Oct 12 2021 10:59:56 GMT+0100 (GMT+01:00)

 sql all columns

/* To retreive the column names of table using sql */
SELECT
  COLUMN_NAME.FROM INFORMATION_SCHEMA.COLUMNS.WHERE TABLE_NAME = 'Your Table Name'
SELECT
  TABLE_NAME
FROM
  INFORMATION_SCHEMA.TABLES -- MySQL SELECT *  FROM INFORMATION_SCHEMA.COLUMNS;  -- SQL Server (possible solution) SELECT *  FROM SYS.COLUMNS;  -- Oracle SELECT *  FROM ALL_TAB_COLS; -- (If you only want user-defined columns) -- ALL_TAB_COLS : only user-defined columns -- ALL_TAB_COLUMNS : both user-defined AND system columns


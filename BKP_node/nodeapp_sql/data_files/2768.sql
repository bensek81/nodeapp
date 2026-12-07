2768

Tue Oct 12 2021 10:58:16 GMT+0100 (GMT+01:00)

 oracle find all tables with column name

-- Oracle-specific -- all_tab_columns is a magic table listing all columns from all tables select table_name from all_tab_columns where column_name = 'PICK_COLUMN';
SELECT
  *
FROM
  USER_TAB_COLUMNS
WHERE
  COLUMN_NAME = 'MY_COLUMN';
-- Connected user SELECT * FROM ALL_TAB_COLUMNS WHERE COLUMN_NAME = 'MY_COLUMN';	-- Other schemas SELECT * FROM DBA_TAB_COLUMNS WHERE COLUMN_NAME = 'MY_COLUMN';	-- All tables


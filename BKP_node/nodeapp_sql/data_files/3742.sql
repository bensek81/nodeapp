3742

Tue Oct 12 2021 10:59:56 GMT+0100 (GMT+01:00)

 sql alter table add column if exists

IF NOT EXISTS (
  SELECT
    *
  FROM
    INFORMATION_SCHEMA.COLUMNS
  WHERE
    TABLE_NAME = 'table_name'
    AND COLUMN_NAME = 'col_name'
) BEGIN
ALTER TABLE
  table_name
ADD
  col_name data_type NULL
END;


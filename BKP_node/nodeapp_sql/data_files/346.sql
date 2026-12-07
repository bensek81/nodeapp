346

Tue Oct 12 2021 10:54:09 GMT+0100 (GMT+01:00)

 alter table add comment oracle

COMMENT ON TABLE table_name IS 'A table comment';
COMMENT ON COLUMN table_name.MY_COLUMN IS 'A column comment';
SELECT
  *
FROM
  ALL_TAB_COMMENTS
WHERE
  TABLE_NAME = 'TABLE_NAME';
SELECT
  *
FROM
  ALL_COL_COMMENTS
WHERE
  TABLE_NAME = 'TABLE_NAME';


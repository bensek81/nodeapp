2676

Tue Oct 12 2021 10:58:07 GMT+0100 (GMT+01:00)

 oracle columns table

SELECT
  *
FROM
  USER_TAB_COLS
WHERE
  TABLE_NAME = 'my_table';
SELECT
  *
FROM
  ALL_TAB_COLS
WHERE
  TABLE_NAME = 'my_table';
SELECT
  *
FROM
  DBA_TAB_COLS
WHERE
  TABLE_NAME = 'my_table';


2925

Tue Oct 12 2021 10:58:32 GMT+0100 (GMT+01:00)

 oracle show grants on table

SELECT
  *
FROM
  DBA_TAB_PRIVS
WHERE
  TABLE_NAME = 'MY_TABLE';


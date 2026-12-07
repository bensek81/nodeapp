1079

Tue Oct 12 2021 10:55:24 GMT+0100 (GMT+01:00)

 get all tables using like

select
  *
from
  sys.tables
where
  name like '%tablename%'
SELECT
  *
FROM
  INFORMATION_SCHEMA.TABLES
WHERE
  TABLE_NAME LIKE '%%'


993

Tue Oct 12 2021 10:55:15 GMT+0100 (GMT+01:00)

 extract month from date in mysql

SELECT
  MONTH(field_name) as month
FROM
  yourtable
SELECT
  DATE_FORMAT(test_date, '%Y%m') AS date
FROM
  test_table;
SELECT
  EXTRACT(
    MONTH
    FROM
      '2020-07-05'
  )
SELECT
  MONTHNAME(
    column_date,
    & rsquo;
% m & rsquo;
)
) as monthname
from
  tablename;
MONTH(date)


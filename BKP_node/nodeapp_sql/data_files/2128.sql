2128

Tue Oct 12 2021 10:57:13 GMT+0100 (GMT+01:00)

 mysql extract month from date

SELECT
  MONTH(field_name) as month
FROM
  yourtable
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


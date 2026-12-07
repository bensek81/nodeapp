1961

Tue Oct 12 2021 10:56:54 GMT+0100 (GMT+01:00)

 mysql case when multiple conditions

SELECT
  CASE
    col1
    WHEN 'agree' THEN 'Ok'
    WHEN 'disagree' THEN 'Ko'
    ELSE CASE
      WHEN col2 >= 1 THEN 'Ko'
      ELSE 'Maybe'
    END
  END AS my_result
FROM
  table_name;
select
  (
    case
      when (value1 = 1) then (value2)
      when (value2 = 1) then (value1)
    end
  ) as newColumnname
from
  tablename
where
  value1 = 1
  or value2 = 1


1959

Tue Oct 12 2021 10:56:54 GMT+0100 (GMT+01:00)

 mysql case when as column name

SELECT
  CASE
    lower(col1)
    WHEN 'agree' THEN 'Ok'
    WHEN 'disagree' THEN 'Ko'
    ELSE CASE
      WHEN col2 = 1 THEN 'Ko'
      ELSE 'Maybe'
    END
  END AS my_result
FROM
  table_name;


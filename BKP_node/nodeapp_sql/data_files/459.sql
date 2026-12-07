459

Tue Oct 12 2021 10:54:21 GMT+0100 (GMT+01:00)

 case statement in oracle with multiple conditions examples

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


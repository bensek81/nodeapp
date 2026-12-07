2565

Tue Oct 12 2021 10:57:55 GMT+0100 (GMT+01:00)

 nested case statement in sql oracle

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


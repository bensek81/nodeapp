3999

Tue Oct 12 2021 11:00:22 GMT+0100 (GMT+01:00)

 sql max count

SELECT
  max(MY_COLUMN)
FROM
  my_table;
SELECT
  MY_ID,
  max(MY_COLUMN)
FROM
  my_table
GROUP BY
  ID;
-- Max by MY_ID
●
SELECT
  first - name,
  MAX(salary)
FROM
  department d
  LEFT OUTER JOIN employee e ON (d.department_id = e.department_id)
GROUP BY
  department_id;


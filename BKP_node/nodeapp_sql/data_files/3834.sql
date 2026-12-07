3834

Tue Oct 12 2021 11:00:06 GMT+0100 (GMT+01:00)

 sql create view

CREATE VIEW view_name AS
SELECT
  column1,
  column2,
...FROM table_name
WHERE
  condition;
CREATE VIEW view_name AS
SELECT
  id,
  category,
  MAX(created_at),
  content,
  title
FROM
  table
WHERE
  condition
GROUP BY
  category


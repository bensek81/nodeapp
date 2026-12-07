2007

Tue Oct 12 2021 10:56:59 GMT+0100 (GMT+01:00)

 mysql concatenate two columns into one

SELECT
  CONCAT(first_name, ' ', last_name) AS 'Name',
  dept
FROM
  users;
SELECT
  concat(first_column, ' ', second_column)
from
  table_name


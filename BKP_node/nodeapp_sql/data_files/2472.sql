2472

Tue Oct 12 2021 10:57:46 GMT+0100 (GMT+01:00)

 mysql to get column name in database

SELECT
  table_name,
  column_name
from
  information_schema.columns
WHERE
  column_name LIKE '%column_name_to_search%';


3544

Tue Oct 12 2021 10:59:36 GMT+0100 (GMT+01:00)

 search mysql database for column

SELECT
  table_name,
  column_name
from
  information_schema.columns
WHERE
  column_name LIKE '%column_name_to_search%';


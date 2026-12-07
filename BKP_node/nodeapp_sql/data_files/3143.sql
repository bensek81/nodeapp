3143

Tue Oct 12 2021 10:58:54 GMT+0100 (GMT+01:00)

 postgres concat

update
  "ExportTables"
SET
  "Name" = CONCAT("Name", '.csv')
SELECT
  'Concatenation' | | ' ' | | 'Operator' AS result_string;


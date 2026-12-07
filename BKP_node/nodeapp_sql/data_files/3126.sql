3126

Tue Oct 12 2021 10:58:52 GMT+0100 (GMT+01:00)

 postgre describe table

-- All information SELECT * FROM information_schema.columns WHERE table_schema = 'some_schema' AND TABLE_NAME = 'some_table';  -- Or a more simplified version  SELECT    table_name,    column_name,    data_type FROM    information_schema.columns WHERE    table_name = 'some_table';
postgres = # \ d schema.tablename;
SELECT
  table_name,
  column_name,
  data_type
FROM
  information_schema.columns
WHERE
  table_name = 'city';
postgres = # \ d tablename;


4645

Tue Oct 12 2021 11:01:29 GMT+0100 (GMT+01:00)

 view detailed table schema postgresql

-- All information SELECT * FROM information_schema.columns WHERE table_schema = 'some_schema' AND TABLE_NAME = 'some_table';  -- Or a more simplified version  SELECT    table_name,    column_name,    data_type FROM    information_schema.columns WHERE    table_name = 'some_table';


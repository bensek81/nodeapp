4618

Tue Oct 12 2021 11:01:26 GMT+0100 (GMT+01:00)

 upsert postgres

INSERT INTO
  table_name(column_list)
VALUES
(value_list) ON CONFLICT target [ DO NOTHING ] -- or       INSERT INTO table_name(column_list) VALUES(value_list) ON CONFLICT target DO UPDATE SET column_1 = value_1, .. WHERE condition]


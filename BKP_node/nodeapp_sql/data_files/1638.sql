1638

Tue Oct 12 2021 10:56:22 GMT+0100 (GMT+01:00)

 insert into values multiple

INSERT INTO
  table_name (column_list)
VALUES
  (value_list_1),
  (value_list_2),
...(value_list_n);
INSERT INTO
  table_name (a, b)
VALUES
  (val1, val2);
INSERT INTO
  table_name (a, b)
VALUES
  (val1, val2),
  (val3, val4);
-- 2 rows  -- From a query: INSERT INTO table_name (a, b)  	SELECT val1 AS a, val2 AS b      FROM source_table s 	WHERE s.val1 >= 10;
INSERT INTO
  Data (Col1)
VALUES
  ('Hello'),
  ('World');


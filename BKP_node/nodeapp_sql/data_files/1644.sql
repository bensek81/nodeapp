1644

Tue Oct 12 2021 10:56:23 GMT+0100 (GMT+01:00)

 insert mysql

INSERT INTO
  table1 (col1, col2)
VALUES
  (3, 'A string');
INSERT INTO
  table1 (col1)
VALUES
  (3);
-- col2 will be NULL if allowed INSERT INTO table1 VALUES (3, 'A string');     	-- all table1 columns INSERT INTO table1 (col1, col2) SELECT value3, value1 FROM table2;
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
  tbl_name (a, b, c)
VALUES
(1, 2, 3),
  (4, 5, 6),
  (7, 8, 9);
INSERT INTO
  "table_name" ("column1", "column2", "column3",...)
VALUES
  ('value1', "value2", 'value3',...);


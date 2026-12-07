2216

Tue Oct 12 2021 10:57:21 GMT+0100 (GMT+01:00)

 mysql insert

INSERT INTO
  table_name(c1)
VALUES
(c1) ON DUPLICATE KEY
UPDATE
  c1 =
VALUES
(c1) + 1;
--sql insert quest example INSERT INTO table_name (column1, column2, column3, ...) VALUES (value1, value2, value3, ...);
INSERT INTO
  films (code, title, did, date_prod, kind)
VALUES
  ('T_601', 'Yojimbo', 106, '1961-06-16', 'Drama');
INSERT INTO
  joke(joke_text, joke_date, author_id)
VALUES
  (
    & lsquo;
Humpty Dumpty had a great fall.& rsquo;
,
& lsquo;
1899 & ndash;
03 & ndash;
13 & rsquo;
,
(
  SELECT
    id
  FROM
    author
  WHERE
    author_name = & lsquo;
Famous Anthony & rsquo;
)
);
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


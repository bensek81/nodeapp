2293

Tue Oct 12 2021 10:57:29 GMT+0100 (GMT+01:00)

 mysql order by multiple columns

SELECT
  *
FROM
  table_name
ORDER BY
  col1 ASC;
-- ASCending is default SELECT * FROM table_name ORDER BY col1 DESC;			-- DESCending SELECT * FROM table_name ORDER BY col1 DESC, col2;		-- col1 DESC then col2 ASC
SELECT
  column_name1,
  column_name2,
  column_name3
FROM
  table_name
ORDER BY
  column_name1 [ ASC | DESC ],
  column_name2 [ ASC | DESC ],
...;
ORDER BY
  col1,
  col2 DESC,
  col3;


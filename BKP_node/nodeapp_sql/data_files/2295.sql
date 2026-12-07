2295

Tue Oct 12 2021 10:57:29 GMT+0100 (GMT+01:00)

 mysql order by two columns priority

SELECT
  *
FROM
  table_name
ORDER BY
  col1 ASC;
-- ASCending is default SELECT * FROM table_name ORDER BY col1 DESC;			-- DESCending SELECT * FROM table_name ORDER BY col1 DESC, col2;		-- col1 DESC then col2 ASC


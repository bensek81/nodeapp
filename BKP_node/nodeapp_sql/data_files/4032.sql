4032

Tue Oct 12 2021 11:00:25 GMT+0100 (GMT+01:00)

 sql order by alphabetical

SELECT
  id,
  first_name,
  last_name,
FROM
  customer
ORDER BY
  last_name ASC;
SELECT
  *
FROM
  table_name
ORDER BY
  col1 ASC;
-- ASCending is default SELECT * FROM table_name ORDER BY col1 DESC;			-- DESCending SELECT * FROM table_name ORDER BY col1 DESC, col2;		-- col1 DESC then col2 ASC
ORDER BY
: is for sorting result either in descending
  or ascending order.


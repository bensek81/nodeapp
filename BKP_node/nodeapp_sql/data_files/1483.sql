1483

Tue Oct 12 2021 10:56:05 GMT+0100 (GMT+01:00)

 how to select a column not in group by clause in oracle

SELECT
  a,
  b,
  sum(c)
FROM
  my_table
GROUP BY
  a;
-- Error SELECT a, b, sum(c) FROM my_table GROUP BY a, b;	-- OK, all expressions there -- CASE WHEN statement, for example: SELECT a, CASE WHEN b=1 THEN 'Ok' ELSE 'Ko' END AS r, sum(c)  FROM my_table GROUP BY a, CASE WHEN b=1 THEN 'Ok' ELSE 'Ko' END;		-- No alias name (r)


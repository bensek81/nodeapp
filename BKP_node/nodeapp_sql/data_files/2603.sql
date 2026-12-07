2603

Tue Oct 12 2021 10:57:59 GMT+0100 (GMT+01:00)

 ora-00979 not a group by expression in oracle 19c

SELECT
  a,
  b,
  sum(c)
FROM
  my_table
GROUP BY
  a;
-- Error SELECT a, b, sum(c) FROM my_table GROUP BY a, b;	-- OK, all expressions there -- CASE WHEN statement, for example: SELECT a, CASE WHEN b=1 THEN 'Ok' ELSE 'Ko' END AS r, sum(c)  FROM my_table GROUP BY a, CASE WHEN b=1 THEN 'Ok' ELSE 'Ko' END;		-- No alias name (r)


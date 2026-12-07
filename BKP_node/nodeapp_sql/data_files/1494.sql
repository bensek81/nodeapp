1494

Tue Oct 12 2021 10:56:07 GMT+0100 (GMT+01:00)

 how to select two columns from table with group by one sql server

SELECT
  Name,
  Size,
  AVG(UnitPrice)
FROM
  Products
GROUP BY
  Name,
  Size;


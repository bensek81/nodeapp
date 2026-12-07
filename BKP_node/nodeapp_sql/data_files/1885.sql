1885

Tue Oct 12 2021 10:56:46 GMT+0100 (GMT+01:00)

 multiple order by sql

SELECT
  *
FROM
  People
ORDER BY
  FirstName DESC,
  YearOfBirth ASC The following shows that you can perform
order by
  with more than one column.'ASC' denotes ascending sort order,
  but is optional as it is the default sort order.'DESC' denotes descending sort order
SELECT
  Id,
  CompanyName,
  City,
  Country
FROM
  Supplier
WHERE
  Country IN ('USA', 'Japan', 'Germany')
ORDER BY
  Country ASC,
  CompanyName DESC
SELECT
  *
FROM
  table_name
ORDER BY
  col1 ASC;
-- ASCending is default SELECT * FROM table_name ORDER BY col1 DESC;			-- DESCending SELECT * FROM table_name ORDER BY col1 DESC, col2;		-- col1 DESC then col2 ASC
ORDER BY
  column1 DESC,
  column2 Sort by multiple column:
ORDER BY
  column1 DESC,
  column2
ORDER BY
  column1 DESC,
  column2


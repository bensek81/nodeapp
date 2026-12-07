3053

Tue Oct 12 2021 10:58:45 GMT+0100 (GMT+01:00)

 order by with more than one column

The following shows that you can perform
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


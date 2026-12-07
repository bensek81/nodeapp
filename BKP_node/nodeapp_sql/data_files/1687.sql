1687

Tue Oct 12 2021 10:56:27 GMT+0100 (GMT+01:00)

 intersect sql

The SQL
INTERSECT
clause / operator is used to combine two
SELECT
  statements,
  but returns rows only
from
  the first
SELECT
  statement that are identical to a row in the second
SELECT
  statement.This means
INTERSECT
returns only common rows returned by the two
SELECT
  statements.SELECT ID,
  NAME,
  Amount,
  Date
FROM
  Customers
  LEFT JOIN Orders ON Customers.ID = Orders.Customer_id
INTERSECT
SELECT
  ID,
  NAME,
  Amount,
  Date
FROM
  Customers
  RIGHT JOIN Orders ON Customers.ID = Orders.Customer_id;
INTERSECT
: BASICALLY
INTERSECT
COMBINES COMMON ELEMENTS OF BOTH TABLES
SELECT
  column1 [,
  column2 ]
FROM
  table1 [,
  table2 ] [
WHERE
  condition ]
INTERSECT
SELECT
  column1 [,
  column2 ]
FROM
  table1 [,
  table2 ] [
WHERE
  condition ]


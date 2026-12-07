3883

Tue Oct 12 2021 11:00:11 GMT+0100 (GMT+01:00)

 sql distinct vs unique

SELECT
  [ EmailAddress ],
  [ CustomerName ]
FROM
  [ Customers ]
WHERE
  [ EmailAddress ] IN (
    SELECT
      [ EmailAddress ]
    FROM
      [ Customers ]
    GROUP BY
      [ EmailAddress ]
    HAVING
      COUNT(*) > 1
  ) Unique: helps to ensure that all the
values
  in a column are different Distinct: helps to remove all the duplicate records
  when retrieving the records
from
  a table.


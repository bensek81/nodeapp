162

Tue Oct 12 2021 10:53:49 GMT+0100 (GMT+01:00)

 MySql FULL OUTER JOIN

-- MySql FULL OUTER JOIN  SELECT * FROM t1 LEFT JOIN t2 ON t1.id = t2.id UNION ALL SELECT * FROM t1 RIGHT JOIN t2 ON t1.id = t2.id WHERE t1.id IS NULL
SELECT
  C.FirstName,
  C.LastName,
  C.Country AS CustomerCountry,
  S.Country AS SupplierCountry,
  S.CompanyName
FROM
  Customer C
  FULL JOIN Supplier S ON C.Country = S.Country
ORDER BY
  C.Country,
  S.Country All part of the tables both matching portions
  and unmatching portions
from
  both tables.


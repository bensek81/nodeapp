4233

Tue Oct 12 2021 11:00:46 GMT+0100 (GMT+01:00)

 sql server order by nulls last

SELECT
  *
FROM
  creditCardORDER BY CASE
    WHEN monthlyLimit IS NULL THEN 1
    ELSE 0
  END DESC,
  monthlyLimit DESC;


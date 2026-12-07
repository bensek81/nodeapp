3924

Tue Oct 12 2021 11:00:15 GMT+0100 (GMT+01:00)

 sql get last ID

SELECT
  MAX(id)
FROM
  < tablename >
Select
  Distinct names.xyz
From
  nameList names
  LEFT JOIN nameList idNum ON idNum.xyz > names.xyz
  AND idNum.xyz IS NOT NULL
WHERE
  idNum.xyz IS NULL


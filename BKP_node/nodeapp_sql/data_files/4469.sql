4469

Tue Oct 12 2021 11:01:11 GMT+0100 (GMT+01:00)

 t-sql get duplicate rows

SELECT
  [ CaseNumber ],
  COUNT(*) AS Occurrences
FROM
  [ CaseCountry ]
GROUP BY
  [ CaseNumber ]
HAVING
  (COUNT(*) > 1)


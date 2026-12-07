1955

Tue Oct 12 2021 10:56:54 GMT+0100 (GMT+01:00)

 mysql calculate age

SELECT
  DATEDIFF(CURRENT_DATE, STR_TO_DATE(t.birthday, '%d-%m-%Y')) / 365 AS ageInYears
FROM
  YOUR_TABLE t


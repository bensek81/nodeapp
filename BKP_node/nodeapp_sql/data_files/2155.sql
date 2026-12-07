2155

Tue Oct 12 2021 10:57:15 GMT+0100 (GMT+01:00)

 mysql get age from date

SELECT
  DATEDIFF(CURRENT_DATE, STR_TO_DATE(t.birthday, '%d-%m-%Y')) / 365 AS ageInYears
FROM
  YOUR_TABLE t
SELECT
  YEAR(CURRENT_DATE) - YEAR(t.birthday) AS ageInYears
FROM
  YOUR_TABLE t


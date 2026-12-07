1393

Tue Oct 12 2021 10:55:55 GMT+0100 (GMT+01:00)

 how to get yesterday date in sql

SELECT
  DATEADD(day, -1, CAST(GETDATE() AS date)) AS YesterdayDate;


3995

Tue Oct 12 2021 11:00:22 GMT+0100 (GMT+01:00)

 sql list dates between two dates

DECLARE @ MinDate DATE = '20140101',
@ MaxDate DATE = '20140106';
SELECT
  Date
FROM
  dbo.Calendar
WHERE
  Date >= @ MinDate
  AND Date < @ MaxDate;


804

Tue Oct 12 2021 10:54:55 GMT+0100 (GMT+01:00)

 declare date variable sql

/ / The code below will get you a date
and time 72 ago.DECLARE @ HoursAgo DATETIME = DATEADD(HOUR, -72, GETDATE());
SELECT
  @ HoursAgo AS DaysOrHoursAgo;


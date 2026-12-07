2467

Tue Oct 12 2021 10:57:45 GMT+0100 (GMT+01:00)

 mysql timediff

SET
  @ date1 = '2010-10-11 00:00:00',
  @ date2 = '2010-10-10 00:00:00';
SELECT
  TIMEDIFF(@ date1, @ date2) AS 'TIMEDIFF',
  TIMESTAMPDIFF(hour, @ date1, @ date2) AS 'TIMESTAMPDIFF';


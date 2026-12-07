782

Tue Oct 12 2021 10:54:53 GMT+0100 (GMT+01:00)

 datepart postgres

SELECT
  date_part('day', TIMESTAMP '2001-02-16 20:38:40');
Result: 16
SELECT
  date_part('hour', INTERVAL '4 hours 3 minutes');
Result: 4


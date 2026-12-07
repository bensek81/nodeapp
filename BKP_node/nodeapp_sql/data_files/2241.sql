2241

Tue Oct 12 2021 10:57:23 GMT+0100 (GMT+01:00)

 mysql last friday of current month

SELECT
  LAST_DAY(NOW()) - ((7 + WEEKDAY(LAST_DAY(NOW())) - 4) % 7);


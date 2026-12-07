585

Tue Oct 12 2021 10:54:33 GMT+0100 (GMT+01:00)

 convert epoch to date in sql server

SELECT
  FROM_UNIXTIME(FLOOR(EPOCH_TIMESTAMP / 1000))
FROM
  table;
--if milliseconds SELECT FROM_UNIXTIME(FLOOR(EPOCH_TIMESTAMP)) FROM table; --no milliseconds


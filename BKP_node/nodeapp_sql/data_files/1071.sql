1071

Tue Oct 12 2021 10:55:23 GMT+0100 (GMT+01:00)

 generate sequence number in sql server

SELECT
  SeqNum = RIGHT('00000' + CAST(1 AS VARCHAR(5)), 5)


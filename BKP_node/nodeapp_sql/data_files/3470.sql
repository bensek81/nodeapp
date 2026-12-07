3470

Tue Oct 12 2021 10:59:29 GMT+0100 (GMT+01:00)

 replace \n sql

SELECT
  REPLACE(REPLACE(@ str, CHAR(13), ''), CHAR(10), '')


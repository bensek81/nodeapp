4162

Tue Oct 12 2021 11:00:39 GMT+0100 (GMT+01:00)

 sql server add time to date

DECLARE @ date DATETIME
SET
  @ date = '2010-10-01'
SET
  @ date = @ date + '15:00:00'
SELECT
  @ date AS DATETIME


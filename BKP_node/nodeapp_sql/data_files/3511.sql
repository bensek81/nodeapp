3511

Tue Oct 12 2021 10:59:33 GMT+0100 (GMT+01:00)

 rows to comma separated values in mssql

DECLARE @ test NVARCHAR(max)
SELECT
  @ test = COALESCE(@ test + ',', '') + field2
FROM
  # test
SELECT
  field2 = @ test


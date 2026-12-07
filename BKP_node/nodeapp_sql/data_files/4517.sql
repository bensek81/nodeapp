4517

Tue Oct 12 2021 11:01:16 GMT+0100 (GMT+01:00)

 trim leading zeros in sql

SUBSTRING(
  str_col,
  PATINDEX('%[^0]%', str_col + '.'),
  LEN(str_col)
)


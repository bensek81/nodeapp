4239

Tue Oct 12 2021 11:00:46 GMT+0100 (GMT+01:00)

 sql server remove 0 from left

SUBSTRING(
  str_col,
  PATINDEX('%[^0]%', str_col + '.'),
  LEN(str_col)
)


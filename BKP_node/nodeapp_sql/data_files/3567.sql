3567

Tue Oct 12 2021 10:59:38 GMT+0100 (GMT+01:00)

 select amount weeks between two dates mysql

# # syntax: FLOOR(
  DATEDIFF(DATE(column_end_date), DATE(column_ini_date)) / 7
)
Select
  FLOOR(DATEDIFF(DATE(20090215), DATE(20090101)) / 7);


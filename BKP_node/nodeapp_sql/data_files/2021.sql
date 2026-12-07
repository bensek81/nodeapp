2021

Tue Oct 12 2021 10:57:01 GMT+0100 (GMT+01:00)

 mysql count newlines in field

select
  LENGTH(my_column) - LENGTH(REPLACE(my_column, '\n', '')) as total_new_lines


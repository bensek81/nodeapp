1352

Tue Oct 12 2021 10:55:51 GMT+0100 (GMT+01:00)

 how to find names includes in sql

select
  employee_name
from
  employees
where
  employee_name LIKE 'A%'
  OR employee_name LIKE 'B%'
order by
  employee_name


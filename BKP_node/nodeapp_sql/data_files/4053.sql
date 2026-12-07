4053

Tue Oct 12 2021 11:00:27 GMT+0100 (GMT+01:00)

 sql print all names that start with a given letter

select
  employee_name
from
  employees
where
  employee_name LIKE 'A%'
  OR employee_name LIKE 'B%'
order by
  employee_name


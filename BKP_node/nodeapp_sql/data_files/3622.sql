3622

Tue Oct 12 2021 10:59:44 GMT+0100 (GMT+01:00)

 self join example

SELECT
  e.first_name + ' ' + e.last_name employee,
  m.first_name + ' ' + m.last_name manager
FROM
  sales.staffs e
  INNER JOIN sales.staffs m ON m.staff_id = e.manager_id
ORDER BY
  manager;


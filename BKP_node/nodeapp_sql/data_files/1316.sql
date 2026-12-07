1316

Tue Oct 12 2021 10:55:47 GMT+0100 (GMT+01:00)

 how to delete multiple rows in sql

DELETE FROM
  employees
WHERE
  last_name = 'Johnson'
  AND employee_id >= 80;
DELETE projects,
images
FROM
  projects,
  images
WHERE
  projects.p_id = ?
  AND projects.p_id = images.p_id;
/ / in order to do such use between keyword
delete from
  students
where
  id between 6 and 10


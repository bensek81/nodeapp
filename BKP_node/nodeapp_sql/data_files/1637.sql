1637

Tue Oct 12 2021 10:56:22 GMT+0100 (GMT+01:00)

 insert into table from another table mysql

INSERT INTO
  table1 (emp_id, fname)
SELECT
  emp_id,
  fname
FROM
  table2
WHERE
  status = 'Active';


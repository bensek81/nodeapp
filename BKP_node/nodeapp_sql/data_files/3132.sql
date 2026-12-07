3132

Tue Oct 12 2021 10:58:53 GMT+0100 (GMT+01:00)

 postgres add column from another table

ALTER TABLE
  customers
ADD
  COLUMN contact_name VARCHAR NOT NULL;
UPDATE
  student
SET
  name = institute.inst_name
FROM
  institute
WHERE
  student.student_id = institute.inst_id;
Alter Postgres Table


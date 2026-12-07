3177

Tue Oct 12 2021 10:58:58 GMT+0100 (GMT+01:00)

 postgres join onto another table and insert column from that table

UPDATE
  student
SET
  name = institute.inst_name
FROM
  institute
WHERE
  student.student_id = institute.inst_id;


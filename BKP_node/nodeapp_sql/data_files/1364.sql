1364

Tue Oct 12 2021 10:55:52 GMT+0100 (GMT+01:00)

 how to get alternate records from a table in sql

Select
  studentId
from
  (
    Select
      rowno,
      studentId
    from
      student
  )
where
  mod(rowno, 2) = 1


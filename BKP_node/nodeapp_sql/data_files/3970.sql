3970

Tue Oct 12 2021 11:00:19 GMT+0100 (GMT+01:00)

 sql join 3 tables

-- LEFT OUTER JOIN is equivalent to LEFT JOIN -- b.VALUE1 is null when ID not in table2 (idem for c.VALUE1 in table3) SELECT a.ID, a.NAME, b.VALUE1, c.VALUE1 FROM table1 a    LEFT OUTER JOIN table2 b ON a.ID = b.ID   LEFT OUTER JOIN table3 c ON a.ID = c.ID WHERE a.ID >= 1000;  -- &dArr; Test it &dArr; (Fiddle source link)
-- Rows with ID existing in both a, b and c -- JOIN is equivalent to INNER JOIN SELECT a.ID, a.NAME, b.VALUE1, c.VALUE1 FROM table1 a    JOIN table2 b ON a.ID = b.ID   JOIN table3 c ON a.ID = c.ID WHERE a.ID >= 1000; -- &dArr; Test it &dArr; (Fiddle source link)
SELECT
  column - names
FROM
  table - name1
  JOIN table - name2 ON column - name1 = column - name2
WHERE
  condition Suppose we are
having
  three table named as Student_details Attendance_details Batch_details
  And we have to apply
  join these three tables for fetching records Example query:
select
  column_names
from
  Student_detail as s
  join Attendance_details as a on s.s_id = a.s_id
  join Batch_details as b on s.s_id = b.s_id;
Here in the above example we implemented simple
join but you change it with own
join requirements.


1714

Tue Oct 12 2021 10:56:29 GMT+0100 (GMT+01:00)

 joins in sql

JOINING 2 Tables in sql
SELECT
  X.Column_Name,
  Y.Column_Name2
FROM
  TABLES1_NAME X
  INNER JOIN TABLES2_NAME Y ON X.Primary_key = Y.Foreign_key;
--FOR EXAMPLE --GET THE FIRST_NAME AND JOB_TITLE --USE EMPLOYEES AND JOBS TABLE --THE RELATIONSHIP IS JOB_ID  SELECT E.FIRST_NAME , J.JOB_TITLE FROM EMPLOYEES E INNER JOIN JOBS J ON J.JOB_ID = E.JOB_ID;
SELECT
  Orders.OrderID,
  Customers.CustomerName,
  Orders.OrderDate
FROM
  Orders
  INNER JOIN Customers ON Orders.CustomerID = Customers.CustomerID;
INNER JOIN: is used
when retrieving data
from
  multiple tables
  and will return only matching data.LEFT OUTER
  JOIN: is used
  when retrieving data
from
  multiple tables
  and will return left table
  and any matching right table records.RIGHT OUTER
  JOIN: is used
  when retrieving data
from
  multiple tables
  and will return right table
  and any matching left table records
  FULL OUTER JOIN: is used
  when retrieving data
from
  multiple tables
  and will return both table records,
  matching
  and non - matching.INNER
  JOIN:
SELECT
  select_list
From
  TableA A
  Inner Join TableB B On A.Key = B.Key
  LEFT OUTER JOIN:
SELECT
  select_list
From
  TableA A
  Left Join TableB B On A.Key = B.Key (
    where
      b.key is null
  ) / / For delete matching data RIGTH OUTER
  JOIN:
SELECT
  select_list
From
  TableA A
  Right Join TableB B On A.Key = B.Key
  FULL JOIN:
SELECT
  select_list
From
  TableA A
  FULL OUTER Join TableB B On A.Key = B.Key -- Rows with ID existing in both a, b and c -- JOIN is equivalent to INNER JOIN SELECT a.ID, a.NAME, b.VALUE1, c.VALUE1 FROM table1 a    JOIN table2 b ON a.ID = b.ID   JOIN table3 c ON a.ID = c.ID WHERE a.ID >= 1000; -- &dArr; Test it &dArr; (Fiddle source link)
  Suppose we are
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
join requirements.INNER
JOIN: is used
when retrieving data
from
  multiple tables
  and will return only matching data.LEFT OUTER
  JOIN: is used
  when retrieving data
from
  multiple tables
  and will return left table
  and any matching right table records.RIGHT OUTER
  JOIN: is used
  when retrieving data
from
  multiple tables
  and will return right table
  and any matching left table records
  FULL OUTER JOIN: is used
  when retrieving data
from
  multiple tables
  and will return both table records,
  matching
  and non - matching.


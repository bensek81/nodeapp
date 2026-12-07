3819

Tue Oct 12 2021 11:00:04 GMT+0100 (GMT+01:00)

 sql count having

-- Classes with more than 10 students SELECT student_class, COUNT(*) FROM students GROUP BY student_class  	HAVING count(*) > 10;
SELECT
  COUNT(*)
FROM
  agents
HAVING
  COUNT(*) > 1;
--count is greater than 1


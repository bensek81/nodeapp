1109

Tue Oct 12 2021 10:55:27 GMT+0100 (GMT+01:00)

 get last three characters in mysql column

SELECT
  NAME
FROM
  STUDENTS
WHERE
  MARKS > 75
ORDER BY
  SUBSTRING(NAME, -3),
  ID;


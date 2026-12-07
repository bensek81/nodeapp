1102

Tue Oct 12 2021 10:55:26 GMT+0100 (GMT+01:00)

 get first n letter of department name in sql

SELECT
  FIRST_NAME,
  SUBSTR(FIRST_NAME, 1, 3),
  LENGTH(FIRST_NAME)
FROM
  EMPLOYEES;


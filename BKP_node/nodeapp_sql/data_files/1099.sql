1099

Tue Oct 12 2021 10:55:26 GMT+0100 (GMT+01:00)

 get first 3 letters in sql

SELECT
  FIRST_NAME,
  SUBSTR(FIRST_NAME, 1, 3),
  LENGTH(FIRST_NAME)
FROM
  EMPLOYEES;
-- substr(string, start, [, length ]) SELECT substr('Hello World', 1, 3) ;      -- Hel SELECT substr('Hello World', 4, 5) ;      -- lo Wo SELECT substr('Hello World', 4);          -- lo World SELECT substr('Hello World', -3);         -- rld


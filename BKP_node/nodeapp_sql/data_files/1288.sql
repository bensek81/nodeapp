1288

Tue Oct 12 2021 10:55:45 GMT+0100 (GMT+01:00)

 how to create a variable in mysql

-- MySQL  SET @variable_name := value;
SET
  start = 1;
SET
  finish = 10;
SELECT
  *
FROM
  places
WHERE
  place BETWEEN start AND finish;


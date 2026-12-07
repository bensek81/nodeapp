2130

Tue Oct 12 2021 10:57:13 GMT+0100 (GMT+01:00)

 mysql factorial stored procedure example

delimiter / / CREATE PROCEDURE fact(IN x BIGINT) BEGIN DECLARE result BIGINT;
DECLARE i BIGINT;
SET
  result = 1;
SET
  i = 1;
WHILE i <= x DO
SET
  result = result * i;
SET
  i = i + 1;
END WHILE;
SELECT
  x AS Number,
  result as Factorial;
END / / delimiter;


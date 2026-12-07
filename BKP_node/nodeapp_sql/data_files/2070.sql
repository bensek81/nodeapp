2070

Tue Oct 12 2021 10:57:06 GMT+0100 (GMT+01:00)

 mysql declare variable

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
-- MySQL  DECLARE variable_name datatype(size) [DEFAULT default_value]; -- Declaring a variable without specifying a default value will result it -- in being a null value. -- Declare is what allows us to create a variable
SET
  @ start = 1,
  @ finish = 10;


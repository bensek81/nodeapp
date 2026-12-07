2514

Tue Oct 12 2021 10:57:50 GMT+0100 (GMT+01:00)

 mysql varchar length

ALTER TABLE
  emp MODIFY COLUMN name VARCHAR(100);
SELECT
  length('abcd')
FROM
  DUAL;
-- Oracle SELECT length('abcd');					-- MySql SELECT len('abcd');						-- SQL Server
TINYTEXT 255 TEXT / VARCHAR 65,
535 MEDIUMTEXT 16,
777,
215 LONGTEXT 4,
294967,
295 65,
535 The length can be specified as a value
from
  0 to 65,
  535.The effective maximum length of a VARCHAR is subject to the maximum row size (65, 535 bytes, which is shared among all columns)
  and the character
set
  used.


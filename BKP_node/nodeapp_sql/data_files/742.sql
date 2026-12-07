742

Tue Oct 12 2021 10:54:49 GMT+0100 (GMT+01:00)

 current date in sql

In MySQL the CURDATE() returns the current date in 'YYYY-MM-DD' format
or 'YYYYMMDD' format depending on whether numeric
or string is used in the function.CURRENT_DATE
and CURRENT_DATE() are the synonym of CURDATE() GETDATE()
SELECT
  getdate();
-- Get Current date in SQL Server
SELECT
  NOW();
It returns current date
and time.INSERT INTO my_table (last_updated)
VALUES
(NOW());
INSERT INTO
  my_table (last_updated)
VALUES
(sysdate);
-- Oracle INSERT INTO my_table (last_updated) VALUES(getdate());	-- SQL Server
SELECT
  CURRENT_DATE
from
  dual;


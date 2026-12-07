743

Tue Oct 12 2021 10:54:49 GMT+0100 (GMT+01:00)

 current date sql

In MySQL the CURDATE() returns the current date in 'YYYY-MM-DD' format
or 'YYYYMMDD' format depending on whether numeric
or string is used in the function.CURRENT_DATE
and CURRENT_DATE() are the synonym of CURDATE()
SELECT
  getdate();
-- Get Current date in SQL Server
INSERT INTO
  my_table (last_updated)
VALUES
(NOW());
INSERT INTO
  my_table (last_updated)
VALUES
(sysdate);
-- Oracle INSERT INTO my_table (last_updated) VALUES(getdate());	-- SQL Server
GETDATE()
Add
  GETDATE() in sql query
where
  you want to pass current timestamp.Example Return the current database system date
  and time:
SELECT
  GETDATE();
NOW()


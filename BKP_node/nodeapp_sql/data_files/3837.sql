3837

Tue Oct 12 2021 11:00:06 GMT+0100 (GMT+01:00)

 sql current date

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
Add
  GETDATE() in sql query
where
  you want to pass current timestamp.Example Return the current database system date
  and time:
SELECT
  GETDATE();


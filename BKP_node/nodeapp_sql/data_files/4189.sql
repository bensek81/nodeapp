4189

Tue Oct 12 2021 11:00:42 GMT+0100 (GMT+01:00)

 sql server current date

GETDATE()
SELECT
  CAST(GETDATE() AS Date);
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


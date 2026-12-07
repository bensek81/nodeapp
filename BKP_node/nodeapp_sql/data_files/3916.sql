3916

Tue Oct 12 2021 11:00:14 GMT+0100 (GMT+01:00)

 sql first day of current year

SELECT
  DATEADD(yy, DATEDIFF(yy, 0, GETDATE()), 0);
-- SQL Server SELECT TRUNC(sysdate, 'YEAR') FROM DUAL;					-- Oracle SELECT MAKEDATE(year(now()), 1);							-- MySQL


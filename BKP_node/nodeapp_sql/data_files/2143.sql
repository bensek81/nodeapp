2143

Tue Oct 12 2021 10:57:14 GMT+0100 (GMT+01:00)

 mysql first day of month

SELECT
  DATEADD(yy, DATEDIFF(yy, 0, GETDATE()), 0);
-- SQL Server SELECT TRUNC(sysdate, 'YEAR') FROM DUAL;					-- Oracle SELECT MAKEDATE(year(now()), 1);							-- MySQL
-- Replace curdate() with your date column SELECT curdate(),  	DATE_SUB( curdate(), INTERVAL DAYOFMONTH(curdate())-1 DAY ) AS '1st of month';


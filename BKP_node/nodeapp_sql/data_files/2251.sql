2251

Tue Oct 12 2021 10:57:24 GMT+0100 (GMT+01:00)

 mysql limit rows

-- MySql SELECT * FROM emp ORDER BY sal DESC LIMIT 5;	 -- SQL Server  SELECT TOP 5 * FROM emp ORDER BY sal DESC;	 -- Oracle < 11g  SELECT * FROM ( SELECT * FROM emp ORDER BY sal DESC ) WHERE ROWNUM <= 5; -- Oracle 12c + SELECT * FROM emp ORDER BY sal DESC FETCH FIRST 5 ROWS ONLY;
SELECT
  *
FROM
  ` members `
LIMIT
  1, 2;
or $ sql = "SELECT * FROM Orders LIMIT 30";
SELECT
  *
FROM
  ` members `
LIMIT
  1, 2;


3992

Tue Oct 12 2021 11:00:22 GMT+0100 (GMT+01:00)

 sql limit results returned

-- MySql SELECT * FROM emp ORDER BY sal DESC LIMIT 5;	 -- SQL Server  SELECT TOP 5 * FROM emp ORDER BY sal DESC;	 -- Oracle < 11g  SELECT * FROM ( SELECT * FROM emp ORDER BY sal DESC ) WHERE ROWNUM <= 5; -- Oracle 12c + SELECT * FROM emp ORDER BY sal DESC FETCH FIRST 5 ROWS ONLY;


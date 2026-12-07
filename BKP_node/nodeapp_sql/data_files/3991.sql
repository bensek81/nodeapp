3991

Tue Oct 12 2021 11:00:21 GMT+0100 (GMT+01:00)

 sql limit order by

-- MySql SELECT * FROM emp ORDER BY sal DESC LIMIT 5;	 -- SQL Server  SELECT TOP 5 * FROM emp ORDER BY sal DESC;	 -- Oracle < 11g  SELECT * FROM ( SELECT * FROM emp ORDER BY sal DESC ) WHERE ROWNUM <= 5; -- Oracle 12c + SELECT * FROM emp ORDER BY sal DESC FETCH FIRST 5 ROWS ONLY;
SELECT
  name
FROM
  column_names
ORDER BY
  name ASC
LIMIT
  3;
SELECT
  expressions
FROM
  tables [
WHERE
  conditions ] [
ORDER BY
  expression [ ASC | DESC ] ]
LIMIT
  number_rows [ OFFSET offset_value ];


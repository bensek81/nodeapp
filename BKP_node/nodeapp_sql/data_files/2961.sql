2961

Tue Oct 12 2021 10:58:36 GMT+0100 (GMT+01:00)

 oracle sql limit results

-- Oracle <= 11g  SELECT * FROM ( SELECT * FROM emp ORDER BY sal DESC ) WHERE ROWNUM <= 5; 	 -- Oracle 12c + SELECT * FROM emp ORDER BY sal DESC FETCH FIRST 5 ROWS ONLY;
SELECT
  *
FROM
  sometable
ORDER BY
  name OFFSET 20 ROWS
FETCH NEXT
  10 ROWS ONLY;
SELECT
  *
FROM
  sometable
ORDER BY
  name OFFSET 20 ROWS
FETCH NEXT
  10 ROWS ONLY;
oracle
limit
  rows


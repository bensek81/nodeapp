4611

Tue Oct 12 2021 11:01:25 GMT+0100 (GMT+01:00)

 updated row plsql

YOU SHOULD USE SQL % rowcount HERE IS AN EXAMPLE
set
  serveroutput ON;
DECLARE i NUMBER;
BEGIN
UPDATE
  employees
SET
  status = 'fired'
WHERE
  name LIKE '%Bloggs';
i: = SQL % rowcount;
--note that assignment has to precede COMMIT     COMMIT;      dbms_output.Put_line(i);  END;


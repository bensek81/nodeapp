371

Tue Oct 12 2021 10:54:11 GMT+0100 (GMT+01:00)

 anonymous block plsql

set
  serveroutput on;
DECLARE v_result NUMBER;
BEGIN v_result: = 1 / 0;
DBMS_OUTPUT.PUT_LINE(v_result);
EXCEPTION
WHEN ZERO_DIVIDE THEN DBMS_OUTPUT.PUT_LINE(SQLERRM);
END;


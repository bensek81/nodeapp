2

Tue Oct 12 2021 09:53:33 GMT+0000 (temps universel coordonné)

 "script output" in sql developer

--SQL Developer: show View | DBMS Output > Add connection(+) SET SERVEROUTPUT ON;
DECLARE v_name VARCHAR2(50): = 'Bond';
BEGIN DBMS_OUTPUT.PUT_LINE('Hello !');
DBMS_OUTPUT.PUT_LINE('My name is ' || v_name);
END;


66

Tue Oct 12 2021 09:53:39 GMT+0000 (temps universel coordonné)

 DBMS OUTPUT.PUT LINE

--SQL Developer: show View | DBMS Output > Add connection(+) SET SERVEROUTPUT ON;
DECLARE v_name VARCHAR2(50): = 'Bond';
BEGIN DBMS_OUTPUT.PUT_LINE('Hello !');
DBMS_OUTPUT.PUT_LINE('My name is ' || v_name);
END;
dbms_output.put_line("YOUR MESSAGE");
set serveroutput on DBMS_OUTPUT.PUT_LINE(v_variable || '-' || v_variable2);
--EXAMPLE SET SERVEROUTPUT ON;
BEGIN DBMS_OUTPUT.PUT_LINE('This is printed. ' || 'This is concatenated and printed too!');
END;
/


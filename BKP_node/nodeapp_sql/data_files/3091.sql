3091

Tue Oct 12 2021 10:58:49 GMT+0100 (GMT+01:00)

 pl/sql print variable

-- SQL Developer :  show View | DBMS Output > Add connection (+) SET SERVEROUTPUT ON; DECLARE 	v_name VARCHAR2(50) := 'Bond'; BEGIN 	DBMS_OUTPUT.PUT_LINE('Hello !'); 	DBMS_OUTPUT.PUT_LINE('My name is ' || v_name); END;


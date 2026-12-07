3876

Tue Oct 12 2021 11:00:10 GMT+0100 (GMT+01:00)

 sql developer output window missing

-- SQL Developer :  show View | DBMS Output > Add connection (+) SET SERVEROUTPUT ON; DECLARE 	v_name VARCHAR2(50) := 'Bond'; BEGIN 	DBMS_OUTPUT.PUT_LINE('Hello !'); 	DBMS_OUTPUT.PUT_LINE('My name is ' || v_name); END;


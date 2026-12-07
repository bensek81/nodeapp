2965

Tue Oct 12 2021 10:58:36 GMT+0100 (GMT+01:00)

 oracle sql number to varchar2

-- Number to Varchar2 DECLARE     myString VARCHAR2(10);     myNumber NUMBER := 100.56; BEGIN     myString := to_char(myNumber);     DBMS_OUTPUT.PUT_LINE(myString);     -- 100,56 END;


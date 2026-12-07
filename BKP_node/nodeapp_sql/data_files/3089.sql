3089

Tue Oct 12 2021 10:58:49 GMT+0100 (GMT+01:00)

 pl/sql loop example

DECLARE l_counter NUMBER: = 0;
BEGIN LOOP l_counter: = l_counter + 1;
IF l_counter > 3 THEN EXIT;
END IF;
dbms_output.put_line('Inside loop: ' | | l_counter);
END LOOP;
-- control resumes here after EXIT   dbms_output.put_line( 'After loop: ' || l_counter ); END;Code language: SQL (Structured Query Language) (sql)


2835

Tue Oct 12 2021 10:58:23 GMT+0100 (GMT+01:00)

 oracle list days between two dates

-- All dates between 01/01/2021 and 15/01/2021 SELECT to_date('01/01/2021', 'DD/MM/YYYY') + ROWNUM - 1 FROM ALL_OBJECTS WHERE ROWNUM <= to_date('15/01/2021', 'DD/MM/YYYY')  	- to_date('01/01/2021', 'DD/MM/YYYY') + 1;
v_numvar: = dt1 - dt2;


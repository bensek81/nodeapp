1361

Tue Oct 12 2021 10:55:52 GMT+0100 (GMT+01:00)

 how to get all dates in a month in oracle

-- All dates between 01/01/2021 and 15/01/2021 SELECT to_date('01/01/2021', 'DD/MM/YYYY') + ROWNUM - 1 FROM ALL_OBJECTS WHERE ROWNUM <= to_date('15/01/2021', 'DD/MM/YYYY')  	- to_date('01/01/2021', 'DD/MM/YYYY') + 1;


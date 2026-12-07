2788

Tue Oct 12 2021 10:58:18 GMT+0100 (GMT+01:00)

 oracle generate list of dates in between a date range

-- All dates between 01/01/2021 and 15/01/2021 SELECT to_date('01/01/2021', 'DD/MM/YYYY') + ROWNUM - 1 FROM ALL_OBJECTS WHERE ROWNUM <= to_date('15/01/2021', 'DD/MM/YYYY')  	- to_date('01/01/2021', 'DD/MM/YYYY') + 1;


2624

Tue Oct 12 2021 10:58:01 GMT+0100 (GMT+01:00)

 oracle all dates between two dates

SELECT
  (END_DT - START_DT) * 60 * 60 * 24
FROM
  MY_TABLE;
-- Seconds SELECT (END_DT - START_DT) * 60 * 24 FROM MY_TABLE;   		-- Minutes SELECT (END_DT - START_DT) * 24 FROM MY_TABLE;   			-- Hours
-- All dates between 01/01/2021 and 15/01/2021 SELECT to_date('01/01/2021', 'DD/MM/YYYY') + ROWNUM - 1 FROM ALL_OBJECTS WHERE ROWNUM <= to_date('15/01/2021', 'DD/MM/YYYY')  	- to_date('01/01/2021', 'DD/MM/YYYY') + 1;
select
  floor(
    months_between(date '2012-10-10', date '2011-10-10') / 12
  )
from
  dual;
select
  floor(
    months_between(date '2012-10-9', date '2011-10-10') / 12
  )
from
  dual;
v_numvar: = dt1 - dt2;


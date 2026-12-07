2740

Tue Oct 12 2021 10:58:14 GMT+0100 (GMT+01:00)

 oracle difference between two dates in seconds

SELECT
  (END_DT - START_DT) * 60 * 60 * 24
FROM
  MY_TABLE;
-- Seconds SELECT (END_DT - START_DT) * 60 * 24 FROM MY_TABLE;   		-- Minutes SELECT (END_DT - START_DT) * 24 FROM MY_TABLE;   			-- Hours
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


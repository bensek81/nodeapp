4317

Tue Oct 12 2021 11:00:54 GMT+0100 (GMT+01:00)

 sql trunc

SELECT
  TRUNC(TO_DATE('27-OCT-92', 'DD-MON-YY'), 'YEAR') "New Year"
FROM
  DUAL;
New Year --------- 01-JAN-92
-- trunc(date, format)						DUAL is for Oracle SELECT trunc(sysdate) FROM DUAL;            -- today 00:00:00 SELECT trunc(sysdate, 'Q') FROM DUAL;       -- 1rst quarter day SELECT trunc(sysdate, 'YEAR') FROM DUAL;    -- 1rst year day SELECT trunc(sysdate, 'MONTH') FROM DUAL;   -- 1rst month day
TRUNC function returns a date truncated to a specific unit of measure.TRUNC function returns a date truncated to a specific unit of measure.


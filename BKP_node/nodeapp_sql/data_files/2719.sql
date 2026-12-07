2719

Tue Oct 12 2021 10:58:12 GMT+0100 (GMT+01:00)

 oracle current date without time

SELECT
  trunc(sysdate)
FROM
  dual;
-- returns a DATE  01/12/2021 00:00:00 SELECT to_char(sysdate, 'DD/MM/YYYY') FROM dual; -- returns a string '01/12/2021'


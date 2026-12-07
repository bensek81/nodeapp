773

Tue Oct 12 2021 10:54:52 GMT+0100 (GMT+01:00)

 date format in oracle

ALTER SESSION
SET
  NLS_DATE_FORMAT = 'DD-MM-YYYY HH24:MI:SS';
SELECT
  sysdate
FROM
  dual;
SELECT
  to_char(sysdate, 'HH24:MI:SS')
FROM
  dual;
TO_CHAR (TO_DATE('0297', 'MM/YY'), 'MM/YY') e.g.,
01 - JAN -17


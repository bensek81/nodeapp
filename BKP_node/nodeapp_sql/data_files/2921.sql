2921

Tue Oct 12 2021 10:58:32 GMT+0100 (GMT+01:00)

 oracle set date format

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
TO_CHAR (TO_DATE('0297', 'MM/YY'), 'MM/YY')
SELECT
  TO_DATE('24-JUL-21', 'DD-MON-RR')
FROM
  dual;
e.g.,
01 - JAN -17


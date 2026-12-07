2918

Tue Oct 12 2021 10:58:32 GMT+0100 (GMT+01:00)

 oracle session date format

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


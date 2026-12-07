3145

Tue Oct 12 2021 10:58:54 GMT+0100 (GMT+01:00)

 postgres convert date to string

SELECT
  TO_CHAR(SYSDATE, 'YYYY-MM-DD')
FROM
  dual;


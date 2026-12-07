2958

Tue Oct 12 2021 10:58:36 GMT+0100 (GMT+01:00)

 oracle sql generate list of days

SELECT
  trunc(sysdate - ROWNUM) DT
FROM
  DUAL CONNECT BY ROWNUM < 366;


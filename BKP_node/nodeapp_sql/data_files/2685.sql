2685

Tue Oct 12 2021 10:58:08 GMT+0100 (GMT+01:00)

 oracle connect by level

SELECT
  trunc(sysdate) + level
FROM
  DUAL CONNECT BY level <= 10;


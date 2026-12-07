4118

Tue Oct 12 2021 11:00:34 GMT+0100 (GMT+01:00)

 sql select connect by level

SELECT
  trunc(sysdate) + level
FROM
  DUAL CONNECT BY level <= 10;


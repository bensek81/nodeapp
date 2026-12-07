2721

Tue Oct 12 2021 10:58:12 GMT+0100 (GMT+01:00)

 oracle current session details

SELECT
  sys_context('USERENV', 'SID')
FROM
  DUAL;


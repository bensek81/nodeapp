2790

Tue Oct 12 2021 10:58:19 GMT+0100 (GMT+01:00)

 oracle get current schema

SELECT
  sys_context('userenv', 'current_schema')
FROM
  DUAL;


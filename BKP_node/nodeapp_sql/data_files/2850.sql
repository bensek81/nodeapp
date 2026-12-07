2850

Tue Oct 12 2021 10:58:24 GMT+0100 (GMT+01:00)

 oracle list service names

SELECT
  VALUE
FROM
  V $ PARAMETER
WHERE
  NAME = 'service_names';
SELECT
  NAME
FROM
  V $ SERVICES;
SELECT
  NAME
FROM
  V $ ACTIVE_SERVICES;
SELECT
  *
FROM
  ALL_SERVICES;
select
  name
from
  V $ SERVICES;
select
  name
from
  V $ ACTIVE_SERVICES;


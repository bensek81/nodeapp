1248

Tue Oct 12 2021 10:55:41 GMT+0100 (GMT+01:00)

 how to check port number for postgresql

SELECT
  *
FROM
  pg_settings
WHERE
  name = 'port';


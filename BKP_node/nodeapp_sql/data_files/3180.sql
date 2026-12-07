3180

Tue Oct 12 2021 10:58:58 GMT+0100 (GMT+01:00)

 postgres killing connections on db

SELECT
  pg_terminate_backend(pid)
FROM
  pg_stat_activity
WHERE
  -- don't kill my own connection!     pid <> pg_backend_pid()     -- don't kill the connections to other databases     AND datname = 'database_name'     ;


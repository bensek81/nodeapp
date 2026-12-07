4644

Tue Oct 12 2021 11:01:29 GMT+0100 (GMT+01:00)

 view and kill postgresql connections to database

/* view connections */
SELECT
  *
FROM
  pg_stat_activity;
/*-&mdash; Kill connections*/
SELECT
  pg_terminate_backend(pid)
FROM
  pg_stat_activity
WHERE
  -- don't kill my own connection!     pid != pg_backend_pid()     -- don't kill the connections to other databases     AND datname = 'clinical_data';  /* kill a specific connection */      select pg_terminate_backend(13337)


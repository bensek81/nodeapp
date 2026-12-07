3069

Tue Oct 12 2021 10:58:47 GMT+0100 (GMT+01:00)

 pgadmin postgres ERROR: database is being accessed by other users

PostgresVersion >= 9.2
SELECT
  pg_terminate_backend(pg_stat_activity.pid)
FROM
  pg_stat_activity
WHERE
  pg_stat_activity.datname = 'name_of_database_to_be_disconnected'
  AND pid <> pg_backend_pid()


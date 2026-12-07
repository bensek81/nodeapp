3152

Tue Oct 12 2021 10:58:55 GMT+0100 (GMT+01:00)

 postgres create database if not exists

SELECT
  'CREATE DATABASE mydb'
WHERE
  NOT EXISTS (
    SELECT
    FROM
      pg_database
    WHERE
      datname = 'mydb'
  ) \ gexec


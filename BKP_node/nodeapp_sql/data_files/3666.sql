3666

Tue Oct 12 2021 10:59:48 GMT+0100 (GMT+01:00)

 show databases in sql server

SELECT
  *
FROM
  SYS.DATABASES EXEC sp_databases
SELECT
  *
FROM
  SYS.SYSDATABASES
SELECT
  name
FROM
  master.SYS.DATABASES


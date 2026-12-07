1466

Tue Oct 12 2021 10:56:03 GMT+0100 (GMT+01:00)

 how to return a dataset from stored procedure in sql server

CREATE PROC myproc AS BEGIN
SELECT
  name
FROM
  SYSOBJECTS
END go DECLARE @ t TABLE (name varchar(100)) INSERT @ t (name) exec myproc


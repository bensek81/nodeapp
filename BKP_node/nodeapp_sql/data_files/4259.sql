4259

Tue Oct 12 2021 11:00:48 GMT+0100 (GMT+01:00)

 sql server stored procedure return value to variable

CREATE PROC myproc AS BEGIN
SELECT
  name
FROM
  SYSOBJECTS
END go DECLARE @ t TABLE (name varchar(100)) INSERT @ t (name) exec myproc


691

Tue Oct 12 2021 10:54:44 GMT+0100 (GMT+01:00)

 create select stored procedure in sql server

CREATE PROCEDURE sp_getRaces AS BEGIN
SELECT
  *
FROM
  dbo.Races
END;


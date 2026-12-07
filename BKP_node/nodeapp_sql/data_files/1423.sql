1423

Tue Oct 12 2021 10:55:59 GMT+0100 (GMT+01:00)

 how to know the sql server edition

SELECT
  @ @ VERSION AS 'SQL Server Version';
SELECT
  SERVERPROPERTY('productversion'),
  SERVERPROPERTY ('productlevel'),
  SERVERPROPERTY ('edition')


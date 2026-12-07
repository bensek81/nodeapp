1826

Tue Oct 12 2021 10:56:40 GMT+0100 (GMT+01:00)

 migrate sql table another database

INSERT INTO
  dbo.YourTableNameHere
SELECT
  *
FROM
  [ SourceServer ].[ SourceDatabase ].dbo.YourTableNameHere


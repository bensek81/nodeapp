1345

Tue Oct 12 2021 10:55:50 GMT+0100 (GMT+01:00)

 how to find columns with null values in sql

declare @ col varchar(255),
@ cmd varchar(max) DECLARE getinfo cursor for
SELECT
  c.name
FROM
  sys.tables t
  JOIN sys.columns c ON t.Object_ID = c.Object_ID
WHERE
  t.Name = 'ADDR_Address' OPEN getinfo
FETCH NEXT
FROM
  getinfo into @ col WHILE @ @ FETCH_STATUS = 0 BEGIN
SELECT
  @ cmd = 'IF NOT EXISTS (SELECT top 1 * FROM ADDR_Address WHERE [' + @ col + '] IS NOT NULL) BEGIN print ''' + @ col + ''' end' EXEC(@ cmd)
FETCH NEXT
FROM
  getinfo into @ col
END CLOSE getinfo DEALLOCATE getinfo


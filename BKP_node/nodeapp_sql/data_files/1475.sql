1475

Tue Oct 12 2021 10:56:04 GMT+0100 (GMT+01:00)

 how to search table name in stored procedure in sql server

SELECT
  Name
FROM
  sys.procedures
WHERE
  OBJECT_DEFINITION(OBJECT_ID) LIKE '%TableNameOrWhatever%'


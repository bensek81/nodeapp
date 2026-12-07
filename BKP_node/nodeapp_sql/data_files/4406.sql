4406

Tue Oct 12 2021 11:01:05 GMT+0100 (GMT+01:00)

 sqlserver: how to search a table used in particular stored procedure

SELECT
  Name
FROM
  sys.procedures
WHERE
  OBJECT_DEFINITION(OBJECT_ID) LIKE '%TableNameOrWhatever%'


4236

Tue Oct 12 2021 11:00:46 GMT+0100 (GMT+01:00)

 sql server query database space available

SELECT
  DB_NAME() AS DbName,
  name AS FileName,
  type_desc,
  size / 128.0 AS CurrentSizeMB,
  size / 128.0 - CAST(FILEPROPERTY(name, 'SpaceUsed') AS INT) / 128.0 AS FreeSpaceMB
FROM
  sys.database_files
WHERE
  type IN (0, 1);


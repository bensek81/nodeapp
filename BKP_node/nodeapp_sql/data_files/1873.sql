1873

Tue Oct 12 2021 10:56:45 GMT+0100 (GMT+01:00)

 mssql list table rows

SELECT
  QUOTENAME(SCHEMA_NAME(sOBJ.schema_id)) + '.' + QUOTENAME(sOBJ.name) AS [ TableName ],
  SUM(sPTN.Rows) AS [ RowCount ]
FROM
  sys.objects AS sOBJ
  INNER JOIN sys.partitions AS sPTN ON sOBJ.object_id = sPTN.object_id
WHERE
  sOBJ.type = 'U'
  AND sOBJ.is_ms_shipped = 0x0
  AND index_id < 2 -- 0:Heap, 1:Clustered GROUP BY        sOBJ.schema_id       , sOBJ.name ORDER BY 2 desc GO


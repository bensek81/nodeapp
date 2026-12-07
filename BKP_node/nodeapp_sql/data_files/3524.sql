3524

Tue Oct 12 2021 10:59:34 GMT+0100 (GMT+01:00)

 sQL query to get all table records count from a database

DECLARE @ TableRowCounts TABLE ([ TableName ] VARCHAR(128), [ RowCount ] INT);
INSERT INTO
  @ TableRowCounts ([ TableName ], [ RowCount ]) EXEC sp_MSforeachtable 'SELECT ''?'' [TableName], COUNT(*) [RowCount] FROM ?';
SELECT
  [ TableName ],
  [ RowCount ]
FROM
  @ TableRowCounts
ORDER BY
  [ TableName ] GO


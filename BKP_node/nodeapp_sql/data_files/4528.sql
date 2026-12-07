4528

Tue Oct 12 2021 11:01:17 GMT+0100 (GMT+01:00)

 tsql array parameter

SELECT
  ProductId,
  Name,
  Tags
FROM
  Product
WHERE
  'clothing' IN (
    SELECT
      value
    FROM
      STRING_SPLIT(Tags, ',')
  );
CREATE TYPE dbo.IDList AS TABLE (ID INT);
GO CREATE PROCEDURE dbo.DoSomethingWithEmployees @ List AS dbo.IDList READONLY AS BEGIN
SET
  NOCOUNT ON;
SELECT
  ID
FROM
  @ List;
END GO CREATE FUNCTION dbo.SplitInts (@ List VARCHAR(MAX), @ Delimiter VARCHAR(255)) RETURNS TABLE AS RETURN (
  SELECT
    Item = CONVERT(INT, Item)
  FROM
    (
      SELECT
        Item = x.i.value('(./text())[1]', 'varchar(max)')
      FROM
        (
          SELECT
            [ XML ] = CONVERT(
              XML,
              '<i>' + REPLACE(@ List, @ Delimiter, '</i><i>') + '</i>'
            ).query('.')
        ) AS a CROSS APPLY [ XML ].nodes('i') AS x(i)
    ) AS y
  WHERE
    Item IS NOT NULL
);
GO


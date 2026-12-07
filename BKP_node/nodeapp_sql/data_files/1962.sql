1962

Tue Oct 12 2021 10:56:54 GMT+0100 (GMT+01:00)

 mysql case when null

SELECT
  IF(guides.colName IS NULL, 'Yes', 'No')
FROM
  tableName;
-- Or SELECT 	CASE        WHEN colName IS NULL THEN 'Yes'       ELSE 'No' 	END FROM tableName;


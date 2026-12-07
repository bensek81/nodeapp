2101

Tue Oct 12 2021 10:57:10 GMT+0100 (GMT+01:00)

 mysql drop index

DROP INDEX ` PRIMARY ` ON t;
create procedure DeleteIndex() begin IF EXISTS (
  SELECT
    *
  FROM
    INFORMATION_SCHEMA.STATISTICS
  WHERE
    TABLE_NAME = 'TableName'
    AND INDEX_NAME = 'IndexName'
    AND INDEX_SCHEMA = 'DbName'
) THEN
ALTER TABLE
  TableName DROP index THead2;
END IF;
END


1503

Tue Oct 12 2021 10:56:08 GMT+0100 (GMT+01:00)

 how to show index type in postgresql

SELECT
  tab.relname,
  cls.relname,
  am.amname
FROM
  pg_index idx
  JOIN pg_class cls ON cls.oid = idx.indexrelid
  JOIN pg_class tab ON tab.oid = idx.indrelid
  JOIN pg_am am ON am.oid = cls.relam;


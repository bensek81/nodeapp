3696

Tue Oct 12 2021 10:59:51 GMT+0100 (GMT+01:00)

 size of all tables in a schema oracle

SELECT
  sum(BYTES) / 1e6 AS SIZE_MB
FROM
  DBA_SEGMENTS
WHERE
  OWNER = 'schema_name';
-- By type SELECT SEGMENT_TYPE, sum(BYTES) / 1e6 AS SIZE_MB FROM DBA_SEGMENTS     WHERE OWNER = 'schema_name' GROUP BY SEGMENT_TYPE; -- By schema SELECT OWNER, sum(BYTES) / 1e6 AS SIZE_MB FROM DBA_SEGMENTS GROUP BY OWNER     ORDER BY SIZE_MB DESC;
-- Oracle: Size of a table in a tablespace SELECT     e.owner,     e.segment_name,     e.tablespace_name,     SUM(e.bytes) / 1048576 megs FROM dba_extents e WHERE     e.owner = 'xxMY_OWNERxx'     AND e.tablespace_name = 'xxMY_TBSxx'     AND e.segment_name = 'xxMY_TABLExx' GROUP BY e.owner, e.segment_name, e.tablespace_name ORDER BY     e.tablespace_name,     e.segment_name;


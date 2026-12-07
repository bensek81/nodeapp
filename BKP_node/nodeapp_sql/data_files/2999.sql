2999

Tue Oct 12 2021 10:58:40 GMT+0100 (GMT+01:00)

 oracle tablespace size

SELECT
  T1.TABLESPACE_NAME,
  T1.BYTES / 1024 / 1024 as "bytes_used (Mb)",
  T2.BYTES / 1024 / 1024 as "bytes_free (Mb)",
  T2.largest / 1024 / 1024 as "largest (Mb)",
  round(((T1.BYTES - T2.BYTES) / T1.BYTES) * 100, 2) percent_used
FROM
  (
    select
      TABLESPACE_NAME,
      sum(BYTES) BYTES
    from
      dba_data_files
    group by
      TABLESPACE_NAME
  ) T1,
  (
    select
      TABLESPACE_NAME,
      sum(BYTES) BYTES,
      max(BYTES) largest
    from
      dba_free_space
    group by
      TABLESPACE_NAME
  ) T2
where
  T1.TABLESPACE_NAME = T2.TABLESPACE_NAME
order by
  ((T1.BYTES - T2.BYTES) / T1.BYTES) desc;
SELECT
  e.OWNER,
  e.SEGMENT_NAME,
  e.TABLESPACE_NAME,
  sum(e.bytes) / 1048576 AS Megs
FROM
  dba_extents e
WHERE
  e.OWNER = 'SCHEME_NAME'
  AND e.TABLESPACE_NAME = 'TBS_NAME'
  AND e.SEGMENT_NAME IN ('TABLE_NAME')
GROUP BY
  e.OWNER,
  e.SEGMENT_NAME,
  e.TABLESPACE_NAME
ORDER BY
  e.TABLESPACE_NAME,
  e.SEGMENT_NAME;
ALTER TABLESPACE tablespace_name
ADD
  DATAFILE 'path_to_datafile' SIZE size AUTOEXTEND ON;
Code language: SQL (Structured Query Language) (sql)


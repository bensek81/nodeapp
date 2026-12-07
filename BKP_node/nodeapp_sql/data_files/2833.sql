2833

Tue Oct 12 2021 10:58:23 GMT+0100 (GMT+01:00)

 oracle list datafiles in tablespace

SELECT
  *
FROM
  DBA_DATA_FILES
WHERE
  TABLESPACE_NAME = 'tbs_name'
ORDER BY
  FILE_NAME;


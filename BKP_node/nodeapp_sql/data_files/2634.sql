2634

Tue Oct 12 2021 10:58:02 GMT+0100 (GMT+01:00)

 oracle alter tablespace add datafile autoextend max size

SELECT
  *
FROM
  DBA_DATA_FILES
WHERE
  TABLESPACE_NAME = 'my_tbs'
ORDER BY
  FILE_NAME;
ALTER TABLESPACE my_tbs
ADD
  DATAFILE '/path/to/my_file.dbf' SIZE 100M AUTOEXTEND OFF;
-- Autoextend with max size: ALTER TABLESPACE my_tbs ADD DATAFILE '/path/to/my_file.dbf'  	SIZE 10G AUTOEXTEND ON NEXT 1G MAXSIZE 32000M;     -- For TEMP tablespace: ALTER TABLESPACE my_tbs ADD TEMPFILE '/path/to/my_file.dbf'  	SIZE 100M AUTOEXTEND OFF;


2688

Tue Oct 12 2021 10:58:08 GMT+0100 (GMT+01:00)

 oracle control file size

SELECT
  substr(NAME, 1, 100) CONTROL_FILE,
  nvl(STATUS, 'Unknown'),
  (BLOCK_SIZE * FILE_SIZE_BLKS) / 1e6 SIZE_MB
FROM
  V $ CONTROLFILE
ORDER BY
  1;


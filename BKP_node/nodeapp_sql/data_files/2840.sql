2840

Tue Oct 12 2021 10:58:23 GMT+0100 (GMT+01:00)

 oracle list of long running queries

SELECT
  SID,
  to_char(START_TIME, 'hh24:mi:ss') STIME,
  MESSAGE,
  (SOFAR / TOTALWORK) * 100 PERCENT
FROM
  V $ SESSION_LONGOPS
WHERE
  SOFAR / TOTALWORK < 1;


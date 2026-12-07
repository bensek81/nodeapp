340

Tue Oct 12 2021 10:54:08 GMT+0100 (GMT+01:00)

 alter system kill session force

-- Get ORACLE Session IDs (SID and SERIAL#) SELECT SID, SERIAL#, STATUS, SERVER FROM V$SESSION WHERE USERNAME = '<username>'; -- Kill session (and wait for rollback if any...) ALTER SYSTEM KILL SESSION 'SID,SERIAL#' IMMEDIATE;


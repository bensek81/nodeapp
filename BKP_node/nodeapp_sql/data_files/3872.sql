3872

Tue Oct 12 2021 11:00:10 GMT+0100 (GMT+01:00)

 sql developer kill session

-- Get ORACLE Session IDs (SID and SERIAL#) SELECT SID, SERIAL#, STATUS, SERVER FROM V$SESSION WHERE USERNAME = '<username>'; -- Kill session (and wait for rollback if any...) ALTER SYSTEM KILL SESSION 'SID,SERIAL#' IMMEDIATE;


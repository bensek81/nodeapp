2822

Tue Oct 12 2021 10:58:22 GMT+0100 (GMT+01:00)

 oracle kill session by username

-- Get ORACLE Session IDs (SID and SERIAL#) SELECT SID, SERIAL#, STATUS, SERVER FROM V$SESSION WHERE USERNAME = '<username>'; -- Kill session (and wait for rollback if any...) ALTER SYSTEM KILL SESSION 'SID,SERIAL#' IMMEDIATE;
-- Get Job session IDs SELECT jr.JOB, s.USERNAME, s.SID, s.SERIAL#, p.SPID, s.LOCKWAIT, s.LOGON_TIME FROM DBA_JOBS_RUNNING jr, V$SESSION s, V$PROCESS p WHERE jr.SID = s.SID AND s.PADDR = p.ADDR ORDER BY jr.JOB; -- Or simply a session SELECT SID, SERIAL#, STATUS, SERVER FROM V$SESSION WHERE USERNAME = '<username>'; -- Kill session with IDs and wait for rollback if any... ALTER SYSTEM KILL SESSION 'SID,SERIAL#' IMMEDIATE; -- To simply stop job without killing session: BEGIN     DBMS_SCHEDULER.STOP_JOB(JOB_NAME => 'scheme.job_name', FORCE => TRUE); END;


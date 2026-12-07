4634

Tue Oct 12 2021 11:01:28 GMT+0100 (GMT+01:00)

 v$transaction, v$session

-- Active transactions (generating UNDO) SELECT s.SID, s.SERIAL#, s.CLIENT_INFO, t.ADDR, sum(t.USED_UBLK) FROM V$TRANSACTION t,      V$SESSION s WHERE t.ADDR = s.TADDR GROUP BY s.SID, s.SERIAL#, s.CLIENT_INFO, t.ADDR;


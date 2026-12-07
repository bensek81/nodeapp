3034

Tue Oct 12 2021 10:58:44 GMT+0100 (GMT+01:00)

 oracle v$session

-- Active transactions (generating UNDO) SELECT s.SID, s.SERIAL#, s.CLIENT_INFO, t.ADDR, sum(t.USED_UBLK) FROM V$TRANSACTION t,      V$SESSION s WHERE t.ADDR = s.TADDR GROUP BY s.SID, s.SERIAL#, s.CLIENT_INFO, t.ADDR;


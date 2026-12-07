737

Tue Oct 12 2021 10:54:49 GMT+0100 (GMT+01:00)

 cross schema query oracle 2 users

-- Most likely, you need your DBA to grant user A access to whatever tables in the PCT schema that you need. Something like: GRANT SELECT ON pct.pi_int TO a;


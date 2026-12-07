3179

Tue Oct 12 2021 10:58:58 GMT+0100 (GMT+01:00)

 postgres kill running query

--Stop the query normally SELECT pg_cancel_backend(pid);  --Terminate immediately SELECT pg_terminate_backend(pid);


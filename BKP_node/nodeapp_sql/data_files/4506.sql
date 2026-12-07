4506

Tue Oct 12 2021 11:01:15 GMT+0100 (GMT+01:00)

 today minus 15 days postgresql

--yesterday SELECT NOW() - INTERVAL '1 DAY';  --Unrelated to the question, but PostgreSQL also supports some shortcuts: SELECT 'yesterday'::TIMESTAMP, 'tomorrow'::TIMESTAMP, 'allballs'::TIME;


741

Tue Oct 12 2021 10:54:49 GMT+0100 (GMT+01:00)

 current date in postgresql minus 1 day

--yesterday SELECT NOW() - INTERVAL '1 DAY';  --Unrelated to the question, but PostgreSQL also supports some shortcuts: SELECT 'yesterday'::TIMESTAMP, 'tomorrow'::TIMESTAMP, 'allballs'::TIME;
CURRENT_DATE - INTERVAL '1 DAY'


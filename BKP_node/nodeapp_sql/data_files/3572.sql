3572

Tue Oct 12 2021 10:59:39 GMT+0100 (GMT+01:00)

 select current timestamp - interval '3 days';

--yesterday SELECT NOW() - INTERVAL '1 DAY';  --Unrelated to the question, but PostgreSQL also supports some shortcuts: SELECT 'yesterday'::TIMESTAMP, 'tomorrow'::TIMESTAMP, 'allballs'::TIME;
SELECT
  current_timestamp - interval "3 days";
-- 2020-06-24 08:25:31.759993 America/Los_Angeles


3169

Tue Oct 12 2021 10:58:57 GMT+0100 (GMT+01:00)

 postgres get running query

--Version > 9.2 SELECT pid, age(clock_timestamp(), query_start), usename, query  FROM pg_stat_activity  WHERE query != '<IDLE>' AND query NOT ILIKE '%pg_stat_activity%'  ORDER BY query_start desc;


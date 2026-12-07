2924

Tue Oct 12 2021 10:58:32 GMT+0100 (GMT+01:00)

 oracle show execution plan

-- Without execution EXPLAIN PLAN FOR select ...; SELECT * FROM TABLE(dbms_xplan.display); -- With execution SELECT /*+ gather_plan_statistics */  ...; SELECT * FROM TABLE(dbms_xplan.display_cursor(NULL,NULL,'ALLSTATS LAST'));


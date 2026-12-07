2764

Tue Oct 12 2021 10:58:16 GMT+0100 (GMT+01:00)

 oracle explain plan

-- Without execution EXPLAIN PLAN FOR select ...; SELECT * FROM TABLE(dbms_xplan.display); -- With execution SELECT /*+ gather_plan_statistics */  ...; SELECT * FROM TABLE(dbms_xplan.display_cursor(NULL,NULL,'ALLSTATS LAST'));


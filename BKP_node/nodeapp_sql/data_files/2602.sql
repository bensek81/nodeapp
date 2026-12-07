2602

Tue Oct 12 2021 10:57:58 GMT+0100 (GMT+01:00)

 optimize sql query

-- ORACLE: get explain plan for a query -- Without execution EXPLAIN PLAN FOR select ...; SELECT * FROM TABLE(dbms_xplan.display); -- With execution SELECT /*+ gather_plan_statistics */  ...; SELECT * FROM TABLE(dbms_xplan.display_cursor(NULL,NULL,'ALLSTATS LAST'));


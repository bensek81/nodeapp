4157

Tue Oct 12 2021 11:00:38 GMT+0100 (GMT+01:00)

 sql server 2012 query history

SELECT
  t.[ text ]
FROM
  sys.dm_exec_cached_plans AS p CROSS APPLY sys.dm_exec_sql_text(p.plan_handle) AS t
WHERE
  t.[ text ] LIKE N '%something unique about your query%';


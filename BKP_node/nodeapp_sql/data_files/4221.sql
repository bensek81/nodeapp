4221

Tue Oct 12 2021 11:00:44 GMT+0100 (GMT+01:00)

 sql server last executed query

SELECT
  deqs.last_execution_time AS [ Time ],
  dest.text AS [ Query ],
  dest.*
FROM
  sys.dm_exec_query_stats AS deqs CROSS APPLY sys.dm_exec_sql_text(deqs.sql_handle) AS dest
WHERE
  dest.dbid = DB_ID('msdb')
ORDER BY
  deqs.last_execution_time DESC
SELECT
  dest.TEXT AS [ Query ],
  deqs.execution_count [ Count ],
  deqs.last_execution_time AS [ Time ]
FROM
  sys.dm_exec_query_stats AS deqs CROSS APPLY sys.dm_exec_sql_text(deqs.sql_handle) AS dest
ORDER BY
  deqs.last_execution_time DESC


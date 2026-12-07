528

Tue Oct 12 2021 10:54:28 GMT+0100 (GMT+01:00)

 clickhouse disk usage

SELECT
  database,
  table,
  formatReadableSize(sum(bytes)) as size
FROM
  system.parts
WHERE
  active
GROUP BY
  database,
  table
ORDER BY
  sum(bytes) desc
  /* ┌─database─┬─table───────────┬─size────────┐ │ system   │ query_log       │ 41.87 MiB   │ │ tmp      │ test            │ 305.00 B    │ └──────────┴─────────────────┴─────────────┘ */


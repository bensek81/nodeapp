2914

Tue Oct 12 2021 10:58:31 GMT+0100 (GMT+01:00)

 oracle select row max date

SELECT
  t1.*
FROM
  employees t1
  INNER JOIN (
    SELECT
      id,
      max(job_start) AS job_start
    FROM
      employees
    GROUP BY
      id
  ) t2 ON t1.id = t2.id
  AND t1.job_start = t2.job_start;


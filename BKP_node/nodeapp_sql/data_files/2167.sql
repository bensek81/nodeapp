2167

Tue Oct 12 2021 10:57:16 GMT+0100 (GMT+01:00)

 mysql get last 2 month data

SELECT
  *
FROM
  d_jobs
WHERE
  ` job_date ` >= last_day(now()) + interval 1 day - interval 3 month;


4058

Tue Oct 12 2021 11:00:28 GMT+0100 (GMT+01:00)

 sql query for getting data with join and count

Correlated subquery
SELECT
  job_Desc,
  (
    select
      count(*)
    from
      employee
    where
      employee.job_id = jobs.job_id
  ) as count
FROM
  Jobs
ORDER BY
  2 refrence: https: / / azagappan.wordpress.com / 2006 / 06 / 23 / using - count - with - joins / #: ~: text = COUNT(*) returns the number,
  number of unique,
  nonnull
values
.


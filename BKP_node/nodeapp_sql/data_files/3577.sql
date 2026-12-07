3577

Tue Oct 12 2021 10:59:39 GMT+0100 (GMT+01:00)

 select first and last row mysql

SELECT
  (
    SELECT
      *
    FROM
      tableName
    ORDER BY
      col1
    LIMIT
      1
  ) AS first,
  (
    SELECT
      *
    FROM
      tableName
    ORDER BY
      col1 DESC
    LIMIT
      1
  ) AS last;
(
  select
    *
  from
    DemoTable694
  order by
    EmployeeId ASC
  LIMIT
    1
)
UNION
(
  select
    *
  from
    DemoTable694
  order by
    EmployeeId DESC
  LIMIT
    1
);


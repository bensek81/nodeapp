3607

Tue Oct 12 2021 10:59:42 GMT+0100 (GMT+01:00)

 select random rows sql

SELECT
  FIELD_NAME
FROM
  TABLE_NAME
ORDER BY
  RAND()
LIMIT
  1
  /* NOTE if this doesnt work try random() */
SELECT
  column
FROM
  table
ORDER BY
  RAND()
LIMIT
  1 Using a SAMPLE clause,
  we can
select
  random rows.SELECT *
FROM
  table_name SAMPLE(10);


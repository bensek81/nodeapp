4411

Tue Oct 12 2021 11:01:05 GMT+0100 (GMT+01:00)

 sqlstate[imssp]: the active result for the query contains no fields.

with (
  SELECT
    afield INTO # temptable
  FROM
    atable
  WHERE
    anotherfield = 'somevalue'
) AS temptable;
SELECT
  afield,
  anotherfield,
  onemorefield
FROM
  atable
where
  afield NOT IN (
    SELECT
      *
    FROM
      temptable
  );


3295

Tue Oct 12 2021 10:59:11 GMT+0100 (GMT+01:00)

 postgresql make each element in array distinct

SELECT
  ARRAY(
    SELECT
      DISTINCT unnest(t_column)
  )
FROM
  t_name;
SELECT
  ARRAY(
    SELECT
      DISTINCT e
    FROM
      unnest(ARRAY [ a, b, c, d ]) AS a(e)
  )
FROM
  (
    VALUES
      ('foo', 'bar', 'foo', 'baz')
  ) AS t(a, b, c, d);


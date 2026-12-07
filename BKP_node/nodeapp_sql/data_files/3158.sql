3158

Tue Oct 12 2021 10:58:56 GMT+0100 (GMT+01:00)

 postgres declare variable

WITH myconstants (var1, var2) as (
  values
    (5, 'foo')
)
SELECT
  *
FROM
  somewhere,
  myconstants
WHERE
  something = var1
  OR something_else = var2;


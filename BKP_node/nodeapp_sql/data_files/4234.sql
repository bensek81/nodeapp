4234

Tue Oct 12 2021 11:00:46 GMT+0100 (GMT+01:00)

 sql server pagination

SELECT
  col1,
  col2,
...FROM...WHERE...ORDER BY -- this is a MUST there must be ORDER BY statement -- the paging comes here OFFSET     10 ROWS       -- skip 10 rows FETCH NEXT 10 ROWS ONLY; -- take 10 rows
SELECT
  *
FROM
  SampleFruits
ORDER BY
  Id OFFSET 0 ROWS
FETCH NEXT
  7 ROWS ONLY


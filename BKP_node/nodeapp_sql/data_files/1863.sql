1863

Tue Oct 12 2021 10:56:44 GMT+0100 (GMT+01:00)

 ms sql skip take

SELECT
  col1,
  col2,
...FROM...WHERE...ORDER BY -- this is a MUST there must be ORDER BY statement -- the paging comes here OFFSET     10 ROWS       -- skip 10 rows FETCH NEXT 10 ROWS ONLY; -- take 10 rows


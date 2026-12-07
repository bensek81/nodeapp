4281

Tue Oct 12 2021 11:00:50 GMT+0100 (GMT+01:00)

 sql skip the first row

SELECT
  *
FROM
  table
WHERE
  something = 'whatever'
LIMIT
  10 OFFSET 1;


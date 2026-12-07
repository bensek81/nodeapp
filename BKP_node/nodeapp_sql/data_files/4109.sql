4109

Tue Oct 12 2021 11:00:33 GMT+0100 (GMT+01:00)

 sql searching via key word

SELECT
  id,
  description
FROM
  table
WHERE
  MATCH (description) AGAINST('keyword1 keyword2')
SELECT
  id,
  category,
  location
FROM
  table
WHERE
  (
    category LIKE '%keyword%'
    OR location LIKE '%keyword%'
  )


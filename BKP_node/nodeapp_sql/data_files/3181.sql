3181

Tue Oct 12 2021 10:58:58 GMT+0100 (GMT+01:00)

 postgres like case insensitive

using ILIKE instead of LIKE
SELECT
  id
FROM
  groups
WHERE
  LOWER(name) = LOWER('Administrator') -- Postgresql case insensitive: SELECT * FROM people WHERE name ILIKE 'JOHN' -- John -- JOHN -- john


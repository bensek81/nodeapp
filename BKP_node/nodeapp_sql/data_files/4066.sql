4066

Tue Oct 12 2021 11:00:29 GMT+0100 (GMT+01:00)

 sql query to check if column contains alphabets

SELECT
  *
FROM
  table_name
WHERE
  CAST(PRIME_KEY AS STRING) RLIKE '([0-9]+[a-z]+)'


2193

Tue Oct 12 2021 10:57:19 GMT+0100 (GMT+01:00)

 mysql group concat distinct

SELECT
  GROUP_CONCAT(
    DISTINCT categories
    ORDER BY
      categories ASC SEPARATOR ' '
  )
FROM
  table


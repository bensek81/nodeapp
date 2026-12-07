3907

Tue Oct 12 2021 11:00:13 GMT+0100 (GMT+01:00)

 sql field equals multiple values

SELECT
  ads.*,
  location.county
FROM
  ads
  LEFT JOIN location ON location.county = ads.county_id
WHERE
  ads.published = 1
  AND ads.type = 13
  AND ads.county_id IN (2, 5, 7, 9)


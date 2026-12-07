3373

Tue Oct 12 2021 10:59:19 GMT+0100 (GMT+01:00)

 psql join

SELECT
  *
FROM
  weather
  INNER JOIN cities ON (weather.city = cities.name);


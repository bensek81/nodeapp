3753

Tue Oct 12 2021 10:59:57 GMT+0100 (GMT+01:00)

 sql avg and group by

SELECT
  AVG(depdelay),
  origin
FROM
  flight_delays
WHERE
  distance > 2000
GROUP BY
  origin;


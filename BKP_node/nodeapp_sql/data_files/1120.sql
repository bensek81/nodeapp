1120

Tue Oct 12 2021 10:55:28 GMT+0100 (GMT+01:00)

 get records in sql according to month name and count

SELECT
  EXTRACT(
    month
    FROM
      dateofappointment
  ) "Month",
  count(*)
FROM
  appointment
WHERE
  EXTRACT(
    YEAR
    FROM
      dateofappointment
  ) = '2014'
GROUP BY
  EXTRACT(
    month
    FROM
      dateofappointment
  )
ORDER BY
  EXTRACT(
    month
    FROM
      dateofappointment
  );


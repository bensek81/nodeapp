2437

Tue Oct 12 2021 10:57:43 GMT+0100 (GMT+01:00)

 mysql sort by date column

SELECT
  *
FROM
  members
ORDER BY
  date_of_birth DESC;
-- Dates are newest at the top of the table SELECT * FROM members ORDER BY date_of_birth; -- Dates are oldest at the top of the table


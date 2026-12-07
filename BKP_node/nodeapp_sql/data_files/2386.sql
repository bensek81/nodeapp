2386

Tue Oct 12 2021 10:57:38 GMT+0100 (GMT+01:00)

 mysql select true or false

SELECT
  IF(count(*) > 0, "yes", "no") AS output
FROM
  users
WHERE
  name = "admin";
# output = "yes"
or "no"
SELECT
  IF(count(*) > 0, 1, 0) AS output
FROM
  users
WHERE
  name = "qwerty";
# output = 1
or 0


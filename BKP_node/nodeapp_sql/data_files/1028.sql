1028

Tue Oct 12 2021 10:55:19 GMT+0100 (GMT+01:00)

 finding duplicate column values in table with sql

SELECT
  username,
  email,
  COUNT(*)
FROM
  users
GROUP BY
  username,
  email
HAVING
  COUNT(*) > 1
SELECT
  name,
  COUNT(email)
FROM
  users
GROUP BY
  email
HAVING
  COUNT(email) > 1 declare @ YourTable table (id int, name varchar(10), email varchar(50)) INSERT @ YourTable
VALUES
  (1, 'John', 'John-email') INSERT @ YourTable
VALUES
  (2, 'John', 'John-email') INSERT @ YourTable
VALUES
  (3, 'fred', 'John-email') INSERT @ YourTable
VALUES
  (4, 'fred', 'fred-email') INSERT @ YourTable
VALUES
  (5, 'sam', 'sam-email') INSERT @ YourTable
VALUES
  (6, 'sam', 'sam-email')
SELECT
  name,
  email,
  COUNT(*) AS CountOf
FROM
  @ YourTable
GROUP BY
  name,
  email
HAVING
  COUNT(*) > 1


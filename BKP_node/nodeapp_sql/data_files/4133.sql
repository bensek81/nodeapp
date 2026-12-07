4133

Tue Oct 12 2021 11:00:36 GMT+0100 (GMT+01:00)

 sql select max value from multiple rows

SELECT
  name,
  price
FROM
  fake_apps
WHERE
  price = (
    SELECT
      max(price)
    FROM
      fake_apps
  );


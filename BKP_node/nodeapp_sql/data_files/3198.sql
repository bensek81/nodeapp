3198

Tue Oct 12 2021 10:59:00 GMT+0100 (GMT+01:00)

 postgres select max value

SELECT
  *
FROM
  payment
WHERE
  amount = (
    SELECT
      MAX(amount)
    FROM
      payment
  );


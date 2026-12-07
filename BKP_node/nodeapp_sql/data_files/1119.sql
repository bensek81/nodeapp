1119

Tue Oct 12 2021 10:55:28 GMT+0100 (GMT+01:00)

 get record which is available in one table but not in another mysql

SELECT
  *
FROM
  Call
WHERE
  phone_number NOT IN (
    SELECT
      phone_number
    FROM
      Phone_book
  )


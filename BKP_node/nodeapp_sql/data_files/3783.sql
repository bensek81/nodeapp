3783

Tue Oct 12 2021 11:00:00 GMT+0100 (GMT+01:00)

 sql column contains special character

SELECT
  Col1
FROM
  TABLE
WHERE
  Col1 like '%[^a-Z0-9]%'


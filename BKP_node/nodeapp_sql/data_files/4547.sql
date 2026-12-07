4547

Tue Oct 12 2021 11:01:19 GMT+0100 (GMT+01:00)

 two inner joins

SELECT
  c.*,
  i.*,
  a.*
FROM
  invoices i
  INNER JOIN client c ON i.clientid = c.clientid
  INNER JOIN address a ON a.clientid = c.clientid
WHERE
  i.id = 21


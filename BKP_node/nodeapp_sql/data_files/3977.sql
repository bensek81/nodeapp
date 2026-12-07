3977

Tue Oct 12 2021 11:00:20 GMT+0100 (GMT+01:00)

 sql join two queries

SELECT
  t1.Activity,
  t1."Total Amount 2009",
  t2."Total Amount 2008"
FROM
  (query1) as t1,
  (query2) as t2
WHERE
  t1.Activity = t2.Activity


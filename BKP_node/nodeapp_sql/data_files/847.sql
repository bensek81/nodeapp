847

Tue Oct 12 2021 10:55:00 GMT+0100 (GMT+01:00)

 delete rows in sql with condition

DELETE FROM
  table_name
WHERE
  condition;
/ / E.g.DELETE
FROM
  Customer
WHERE
  Age > 65;
DELETE FROM
  Customer
WHERE
  Age > 65
  AND Name = 'XYZ';


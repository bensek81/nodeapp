1559

Tue Oct 12 2021 10:56:14 GMT+0100 (GMT+01:00)

 if column value is null then in mysql

SELECT
  contactname,
  IFNULL(bizphone, homephone) phone
FROM
  contacts;


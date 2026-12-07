3232

Tue Oct 12 2021 10:59:04 GMT+0100 (GMT+01:00)

 postgresql concat string with separator

SELECT
  concat_ws (', ', last_name, first_name) AS full_name
FROM
  customer
ORDER BY
  last_name;
Code language: SQL (Structured Query Language) (sql)


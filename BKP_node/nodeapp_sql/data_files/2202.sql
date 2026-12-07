2202

Tue Oct 12 2021 10:57:20 GMT+0100 (GMT+01:00)

 mysql if null

SELECT
  IFNULL(field, 0) AS field
FROM
  products
WHERE
  id = 1
SELECT
  IFNULL(SUM(field), 0) as field
FROM
  products
SELECT
  *
FROM
  table
WHERE
  YourColumn IS NOT NULL;
# # syntax:
SELECT
  IFNULL(col_with_null_value, default_value);
# # you can see the result
select
  with the string NA
where
  the document is null:
SELECT
  IFNULL(user_document_id, 'NA');
SELECT
  *
FROM
  contacts
WHERE
  last_name IS NULL;
IFNULL(MAX(EMAIL), "example@google.com") as email
SELECT
  *
from
  TABLE
where
  CODE IS NULL
  OR CODE ! = 'C'


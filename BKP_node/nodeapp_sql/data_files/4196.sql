4196

Tue Oct 12 2021 11:00:42 GMT+0100 (GMT+01:00)

 sql server delete records that have a single duplicate column

WITH cte AS (
  SELECT
    contact_id,
    first_name,
    last_name,
    email,
    ROW_NUMBER() OVER (
      PARTITION BY first_name,
      last_name,
      email
      ORDER BY
        first_name,
        last_name,
        email
    ) row_num
  FROM
    sales.contacts
)
DELETE FROM
  cte
WHERE
  row_num > 1;


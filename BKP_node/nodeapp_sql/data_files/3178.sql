3178

Tue Oct 12 2021 10:58:58 GMT+0100 (GMT+01:00)

 postgres json to string

SELECT
  CAST(json_column AS TEXT)
FROM
  table
  or
SELECT
  json_column:: TEXT
FROM
  table
SELECT
  ID,
  (
    SELECT
      string_agg(trim(JsonString:: text, '"'), ', ')
    FROM
      jsonb_array_elements(JsonData - > 'Name') JsonString
  ) AS StringArray
FROM
  tbl_TestJsonArray;
SELECT
  info - > > 'customer' AS customer,
  info - > 'items' - > > 'product' AS product
FROM
  orders
WHERE
  CAST (info - > 'items' - > > 'qty' AS INTEGER) = 2


1631

Tue Oct 12 2021 10:56:22 GMT+0100 (GMT+01:00)

 insert into mysql subquery

INSERT INTO
  qa_costpriceslog (item_code, invoice_code, item_costprice)
SELECT
  /* Literal number values with column aliases */
  1 AS item_code,
  2 AS invoice_code,
  item_costprice
FROM
  qa_items
WHERE
  item_code = 1;


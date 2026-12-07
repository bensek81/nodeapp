56

Tue Oct 12 2021 10:53:38 GMT+0100 (GMT+01:00)

 Create View

CREATE VIEW view_name AS
SELECT
  column1,
  column2,
...FROM table_name
WHERE
  condition;
CREATE VIEW vw_Names AS
SELECT
  ProductName,
  Price
FROM
  Products;
GO CREATE VIEW view_name AS
SELECT
  id,
  category,
  MAX(created_at),
  content,
  title
FROM
  table
WHERE
  condition
GROUP BY
  category CREATE VIEW sales.daily_sales AS
SELECT
  year(order_date) AS y,
  month(order_date) AS m,
  day(order_date) AS d,
  p.product_id,
  product_name,
  quantity * i.list_price AS sales
FROM
  sales.orders AS o
  INNER JOIN sales.order_items AS i ON o.order_id = i.order_id
  INNER JOIN production.products AS p ON p.product_id = i.product_id;
Code language: SQL (Structured Query Language) (sql)


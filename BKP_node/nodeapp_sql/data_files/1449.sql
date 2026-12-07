1449

Tue Oct 12 2021 10:56:02 GMT+0100 (GMT+01:00)

 how to relationship query two different tables in MySQL

create table yourTableName (
  select
    *
  from
    yourTableName1
)
UNION
(
  select
    *
  from
    yourTableName2
);
SELECT
  product_name,
  customer.name,
  date_of_sale
FROM
  sales,
  product,
  customer
WHERE
  product.product_id = sales.product_id
  AND customer.customer_id >= sales.customer_id
LIMIT
  0, 30


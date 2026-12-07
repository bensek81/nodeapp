1746

Tue Oct 12 2021 10:56:32 GMT+0100 (GMT+01:00)

 left join mysql with where clause

/*Two tables: CUSTOMERS table and ORDERS table. ORDERS table contains STATUS attribute.*/
SELECT
  customers.customerNumber,
  customerName,
  orderNumber,
  status
FROM
  customers
  LEFT JOIN orders ON orders.customerNumber = customers.customerNumber;
-- LEFT OUTER JOIN is equivalent to LEFT JOIN -- b.VALUE1 is null when ID not in table2 (idem for c.VALUE1 in table3) SELECT a.ID, a.NAME, b.VALUE1, c.VALUE1 FROM table1 a    LEFT OUTER JOIN table2 b ON a.ID = b.ID   LEFT OUTER JOIN table3 c ON a.ID = c.ID WHERE a.ID >= 1000;  -- &dArr; Test it &dArr; (Fiddle source link)


2243

Tue Oct 12 2021 10:57:23 GMT+0100 (GMT+01:00)

 mysql left join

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
SELECT
  bk1.book_name,
  bk1.isbn_no,
  bk1.book_price,
  bk1.pub_lang
FROM
  book_mast bk1
  LEFT JOIN book_mast bk2 ON bk1.book_price < bk2.book_price
WHERE
  bk2.pub_lang = 'German';
SELECT
  Student_details.*,
  Attendance.*
FROM
  Student_details
  LEFT JOIN Attendance ON Student_details.s_id = Attendance.s_id;


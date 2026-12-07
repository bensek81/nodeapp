4050

Tue Oct 12 2021 11:00:27 GMT+0100 (GMT+01:00)

 sql pivot oracle

SELECT
  * -- Total invoices per gender FROM (     SELECT invoice, gender     FROM sales ) d PIVOT (     sum(invoice)     FOR gender IN ('F' AS "Women", 'M' AS "Men") ); -- Table Sales: CREATE TABLE sales (     gender VARCHAR2(1 BYTE),		-- 'F' or 'M'     invoice NUMBER );


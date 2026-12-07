2347

Tue Oct 12 2021 10:57:34 GMT+0100 (GMT+01:00)

 mysql return 0 if null

SELECT IFNULL(field, 0) AS field FROM products WHERE id = 1  SELECT IFNULL(SUM(field), 0) as field FROM products
SELECT IF((SELECT CASE WHEN 1>0 THEN 'true' ELSE 'false' END),'true','false');


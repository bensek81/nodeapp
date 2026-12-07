2340

Tue Oct 12 2021 10:57:33 GMT+0100 (GMT+01:00)

 mysql replace string in table

UPDATE
  products
SET
  productDescription = REPLACE(productDescription, 'abuot', 'about');


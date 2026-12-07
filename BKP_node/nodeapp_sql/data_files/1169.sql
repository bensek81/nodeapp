1169

Tue Oct 12 2021 10:55:33 GMT+0100 (GMT+01:00)

 having in mysql

SELECT
  ordernumber,
  SUM(quantityOrdered) AS itemsCount,
  SUM(priceeach * quantityOrdered) AS total
FROM
  orderdetails
GROUP BY
  ordernumber
HAVING
  total > 1000;
SELECT
  colonne1,
  SUM(colonne2)
FROM
  nom_table
GROUP BY
  colonne1
HAVING
  fonction(colonne2) operateur valeur


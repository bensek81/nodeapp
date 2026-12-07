4443

Tue Oct 12 2021 11:01:09 GMT+0100 (GMT+01:00)

 string to int mysql

SELECT
  field,
  CONVERT(field, UNSIGNED INTEGER) AS num
FROM
  table;
SELECT
  CAST(PROD_CODE AS INT)
FROM
  PRODUCT
SELECT
  CAST(aField as UNSIGNED)
from
  table;
-- for VARCHAR use CHAR(50), INT use UNSIGNED


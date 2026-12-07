3988

Tue Oct 12 2021 11:00:21 GMT+0100 (GMT+01:00)

 sql like case sensitive

SELECT
  *
FROM
  table_name
WHERE
  UPPER(col_name) LIKE '%SEARCHED%';
SELECT
  *
FROM
  table_name
WHERE
  col_name LIKE '%Searched%';
-- Case sensitive  SYMBOL	DESCRIPTION	(SQL)                       EXAMPLE %	    zero or more characters	                bl%      'bl, black, blue, blob' _	    a single character	                    h_t      'hot, hat, hit' []	    any single character within brackets	h[oa]t   'hot, hat', but NOT 'hit' ^	    any character not in the brackets	    h[^oa]t  'hit', but NOT 'hot, hat' -	    a range of characters	                [a-b]t   'cat, cbt'
-- Postgresql case insensitive: SELECT * FROM people WHERE name ILIKE 'JOHN' -- John -- JOHN -- john
SELECT
  1
FROM
  dbo.Customers
WHERE
  CustID = @ CustID COLLATE SQL_Latin1_General_CP1_CS_AS
  AND CustPassword = @ CustPassword COLLATE SQL_Latin1_General_CP1_CS_AS
SELECT
  DISTINCT COL_NAME
FROM
  myTable
WHERE
  UPPER(COL_NAME) LIKE UPPER('%PriceOrder%') #
  or
SELECT
  DISTINCT COL_NAME
FROM
  myTable
WHERE
  LOWER(COL_NAME) LIKE LOWER('%PriceOrder%')


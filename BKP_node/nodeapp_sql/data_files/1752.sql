1752

Tue Oct 12 2021 10:56:33 GMT+0100 (GMT+01:00)

 like sql

WHERE
  CustomerName LIKE 'a%' --Finds any values that start with "a" WHERE CustomerName LIKE '%a'	 --Finds any values that end with "a" WHERE CustomerName LIKE '%or%'	 --Finds any values that have "or" in any position WHERE CustomerName LIKE '_r%'	 --Finds any values that have "r" in the second position WHERE CustomerName LIKE 'a__%'	 --Finds any values that start with "a" and are at least 3 characters in length WHERE ContactName LIKE 'a%o'	 --Finds any values that start with "a" and ends with "o"
  #
SELECT
  *
FROM
  table_name
WHERE
  columnName LIKE pattern;
SELECT
  *
FROM
  wilayah_2020
WHERE
  kode LIKE "82%" kode nama --------------------------------- 82.72.08 		Tidore Timur 82.72.08.1001 	Mafututu 82.72.08.1002 	Tosa 82.72.08.1003 	Dowora 82.72.08.1004 	Kalaodi 82.72.08.1005 	Cobodoe 82.72.08.1006 	Doyado 82.72.08.1007 	Jiko Cobo  # 'a%'	Finds any values that start with "a" # '%a'	Finds any values that end with "a" # '%or%'	Finds any values that have "or" in any position # '_r%'	Finds any values that have "r" in the second position # 'a_%'	Finds any values that start with "a" and are at least 2 characters in length # 'a__%'	Finds any values that start with "a" and are at least 3 characters in length # 'a%o'	Finds any values that start with "a" and ends with "o"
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
-- example SELECT Id, ProductName, UnitPrice, Package   FROM Product  WHERE ProductName LIKE 'Cha_' OR ProductName LIKE 'Chan_'
eturns true if the operand value matches a pattern.Example: Returns true if the user & rsquo;
s first_name ends with & lsquo;
son & rsquo;
.SELECT *
FROM
  users
WHERE
  first_name LIKE '%son';
syntax = >
SELECT
  column_name(s)
FROM
  table_name
WHERE
  column_name LIKE pattern / / / / example / / / / / / / / The "%" sign can be used to define wildcards (missing letters in the pattern) both before
  and after the pattern.SELECT *
FROM
  Persons
WHERE
  City LIKE 's%'


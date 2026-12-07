154

Tue Oct 12 2021 10:53:48 GMT+0100 (GMT+01:00)

 MySQL LIKE

WHERE
  CustomerName LIKE 'a%' --Finds any values that start with "a" WHERE CustomerName LIKE '%a'	 --Finds any values that end with "a" WHERE CustomerName LIKE '%or%'	 --Finds any values that have "or" in any position WHERE CustomerName LIKE '_r%'	 --Finds any values that have "r" in the second position WHERE CustomerName LIKE 'a__%'	 --Finds any values that start with "a" and are at least 3 characters in length WHERE ContactName LIKE 'a%o'	 --Finds any values that start with "a" and ends with "o"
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
SELECT
  name
FROM
  products
WHERE
  name LIKE '%Value1'
  OR name LIKE '%Value2';
The LIKE operator is a logical operator that tests whether a string contains a specified pattern
or not.Here is the syntax of the LIKE operator: expression LIKE pattern ESCAPE escape_character This example uses the LIKE operator to find employees whose first names start with a:
SELECT
  employeeNumber,
  lastName,
  firstName
FROM
  employees
WHERE
  firstName LIKE 'a%';
This example uses the LIKE operator to find employees whose last names
end with on e.g.,
Patterson,
Thompson:
SELECT
  employeeNumber,
  lastName,
  firstName
FROM
  employees
WHERE
  lastName LIKE '%on';
For example,
to find all employees whose last names contain on,
you use the following query with the pattern % on %
SELECT
  employeeNumber,
  lastName,
  firstName
FROM
  employees
WHERE
  lastname LIKE '%on%';
SELECT
  *
from
  fiberbox
where
  field REGEXP '1740|1938|1940';
eturns true if the operand value matches a pattern.Example: Returns true if the user & rsquo;
s first_name ends with & lsquo;
son & rsquo;
.SELECT *
FROM
  users
WHERE
  first_name LIKE '%son';


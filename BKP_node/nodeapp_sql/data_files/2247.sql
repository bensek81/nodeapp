2247

Tue Oct 12 2021 10:57:24 GMT+0100 (GMT+01:00)

 mysql like in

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


1751

Tue Oct 12 2021 10:56:33 GMT+0100 (GMT+01:00)

 like query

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
-- example SELECT Id, ProductName, UnitPrice, Package   FROM Product  WHERE ProductName LIKE 'Cha_' OR ProductName LIKE 'Chan_'
eturns true if the operand value matches a pattern.Example: Returns true if the user & rsquo;
s first_name ends with & lsquo;
son & rsquo;
.SELECT *
FROM
  users
WHERE
  first_name LIKE '%son';
WHERE
  CustomerName LIKE 'a%' --Finds any values that start with "a" WHERE CustomerName LIKE '%a'	 --Finds any values that end with "a" WHERE CustomerName LIKE '%or%'	 --Finds any values that have "or" in any position WHERE CustomerName LIKE '_r%'	 --Finds any values that have "r" in the second position WHERE CustomerName LIKE 'a__%'	 --Finds any values that start with "a" and are at least 3 characters in length WHERE ContactName LIKE 'a%o'	 --Finds any values that start with "a" and ends with "o"  (Like) Operator for partial searches using wildcard '%' and '_' For Example: Select * From Employees Where last_name LIKE '_a%';


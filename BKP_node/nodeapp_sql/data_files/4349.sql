4349

Tue Oct 12 2021 11:00:58 GMT+0100 (GMT+01:00)

 sql where contains

WHERE
  CustomerName LIKE 'a%' --Finds any values that start with "a" WHERE CustomerName LIKE '%a'	 --Finds any values that end with "a" WHERE CustomerName LIKE '%or%'	 --Finds any values that have "or" in any position WHERE CustomerName LIKE '_r%'	 --Finds any values that have "r" in the second position WHERE CustomerName LIKE 'a__%'	 --Finds any values that start with "a" and are at least 3 characters in length WHERE ContactName LIKE 'a%o'	 --Finds any values that start with "a" and ends with "o"
SELECT
  *
FROM
  tbl
WHERE
  tbl.col NOT LIKE '%text%';
SELECT
  *
FROM
  mytable
WHERE
  column1 LIKE '%word1%'
  OR column1 LIKE '%word2%'
  OR column1 LIKE '%word3%'
SELECT
  *
FROM
  table
WHERE
  Contains(Column, "test");
-- To find an exact string SELECT * FROM [table] WHERE [field] LIKE '%stringtosearchfor%'.
IF (
  SELECT
    COUNT(*)
  FROM
    foos
  WHERE
    bar = 'baz'
) > 0


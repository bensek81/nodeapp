4061

Tue Oct 12 2021 11:00:28 GMT+0100 (GMT+01:00)

 sql query inner join 3 tables

# no need to use parentheses - works fine
SELECT
  *
FROM
  names A
  INNER JOIN address B ON A.personID = B.personID
  INNER JOIN emailAddress C ON A.personID = C.personID
  INNER JOIN phoneNumbers D ON A.personID = D.personID;
# no need to use parentheses - works fine
SELECT
  *
FROM
  names A
  INNER JOIN address B ON A.personID = B.personID
  INNER JOIN emailAddress C ON A.personID = C.personID
  INNER JOIN phoneNumbers D ON A.personID = D.personID;
SELECT
  column - names
FROM
  table - name1
  JOIN table - name2 ON column - name1 = column - name2
WHERE
  condition


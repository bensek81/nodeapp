1399

Tue Oct 12 2021 10:55:56 GMT+0100 (GMT+01:00)

 how to inner join 4 tables in sql

# no need to use parentheses - works fine
SELECT
  *
FROM
  names A
  INNER JOIN address B ON A.personID = B.personID
  INNER JOIN emailAddress C ON A.personID = C.personID
  INNER JOIN phoneNumbers D ON A.personID = D.personID;


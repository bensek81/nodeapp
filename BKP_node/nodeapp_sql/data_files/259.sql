259

Tue Oct 12 2021 10:53:59 GMT+0100 (GMT+01:00)

 WHERE not regex in SQL

SELECT
  FirstName
FROM
  intque.person_tbl
WHERE
  FirstName NOT REGEXP '^[aeiou].*ok$';


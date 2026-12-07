226

Tue Oct 12 2021 10:53:55 GMT+0100 (GMT+01:00)

 SQL is not like

SELECT
  *
FROM
  emp
WHERE
  name NOT LIKE 'a%' -- not starting with a   AND name NOT LIKE '%a'			-- not ending with a   AND name NOT LIKE '%a%'			-- not containing  a   AND upper(name) NOT LIKE '%A%'	-- not containing  a or A
SELECT
  *
FROM
  Student
WHERE
  FirstName NOT LIKE '%B%'


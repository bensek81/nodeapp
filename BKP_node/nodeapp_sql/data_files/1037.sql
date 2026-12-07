1037

Tue Oct 12 2021 10:55:19 GMT+0100 (GMT+01:00)

 for loop postgresql

FOR r IN
SELECT
  *
FROM
  foo
WHERE
  fooid > 0 LOOP -- can do some processing here         RETURN NEXT r; -- return current row of SELECT     END LOOP;


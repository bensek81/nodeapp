4614

Tue Oct 12 2021 11:01:26 GMT+0100 (GMT+01:00)

 upper and lower in oracle sql

SELECT
  upper('Hello World')
FROM
  dual;
-- HELLO WORLD SELECT lower('Hello World') FROM dual;					-- hello world SELECT inticap('hello world') FROM DUAL; 				-- Hello World
SELECT
  *
FROM
  my_table
WHERE
  upper(MY_COLUMN) = upper('My_String');


3791

Tue Oct 12 2021 11:00:01 GMT+0100 (GMT+01:00)

 sql compare strings

SELECT
  *
FROM
  table
WHERE
  Column = 'test';
-- can use index SELECT * FROM table WHERE Column LIKE '%test%';		-- can't use index SELECT * FROM table WHERE CONTAINS(Column, 'test'); -- faster with full text index


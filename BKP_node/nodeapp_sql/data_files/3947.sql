3947

Tue Oct 12 2021 11:00:17 GMT+0100 (GMT+01:00)

 sql if empty then

SELECT
  COALESCE(NULLIF(SomeColumn, ''), ReplacementColumn)
FROM
  SomeTable IF ISNULL(@ param)
  OR @ param = '' THEN doSomething...


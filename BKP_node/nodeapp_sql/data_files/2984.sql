2984

Tue Oct 12 2021 10:58:39 GMT+0100 (GMT+01:00)

 oracle string length

-- Relevant for SQL-Oracle only  -- syntax LENGTH(<your-string>)  -- example LENGTH('CountCharacters') -- OUTPUT: 15         123456789012345  -- example with query  SELECT 'CountCharacters',LENGTH('CountCharacters') FROM DUAL;  -- OUTPUT: CountCharacters, 15
SELECT
  length('abcd')
FROM
  DUAL;
-- Oracle SELECT length('abcd');					-- MySql / PostGreSQL SELECT len('abcd');						-- SQL Server
SELECT
  length('abcd')
FROM
  DUAL;
-- 4


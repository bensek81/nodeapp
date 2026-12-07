2450

Tue Oct 12 2021 10:57:44 GMT+0100 (GMT+01:00)

 mysql string length

-- Relevant for MySQL only  -- syntax LENGTH(<your-string>)  -- example LENGTH('CountCharacters') -- OUTPUT: 15         123456789012345  -- example with query  SELECT 'CountCharacters',LENGTH('CountCharacters') FROM DUAL;  -- OUTPUT: CountCharacters, 15
SELECT
  length('abcd')
FROM
  DUAL;
-- Oracle SELECT length('abcd');					-- MySql / PostGreSQL SELECT len('abcd');						-- SQL Server
-- Relevant for MS SQL (SQL Server) LEN('string')


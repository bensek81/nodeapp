4290

Tue Oct 12 2021 11:00:51 GMT+0100 (GMT+01:00)

 sql string length

SELECT
  length('abcd')
FROM
  DUAL;
-- Oracle SELECT length('abcd');					-- MySql / PostGreSQL SELECT len('abcd');						-- SQL Server
-- Relevant for SQL-Oracle only  -- syntax LENGTH(<your-string>)  -- example LENGTH('CountCharacters') -- OUTPUT: 15         123456789012345  -- example with query  SELECT 'CountCharacters',LENGTH('CountCharacters') FROM DUAL;  -- OUTPUT: CountCharacters, 15
-- Relevant for MS SQL (SQL Server) LEN('string')
SELECT
  LENGTH('exemple');


1876

Tue Oct 12 2021 10:56:45 GMT+0100 (GMT+01:00)

 mssql string length

SELECT
  length('abcd')
FROM
  DUAL;
-- Oracle SELECT length('abcd');					-- MySql SELECT len('abcd');						-- SQL Server
-- Relevant for SQL-Oracle only  -- syntax LENGTH(<your-string>)  -- example LENGTH('CountCharacters') -- OUTPUT: 15         123456789012345  -- example with query  SELECT 'CountCharacters',LENGTH('CountCharacters') FROM DUAL;  -- OUTPUT: CountCharacters, 15


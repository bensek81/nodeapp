4090

Tue Oct 12 2021 11:00:32 GMT+0100 (GMT+01:00)

 sql remove spaces

SELECT
  REPLACE(' Hello World ', ' ', '')
SELECT
  TRIM('   Exemple   ');
-- 'Exemple' SELECT LTRIM('   Exemple   ');						-- 'Exemple   ' SELECT RTRIM('   Exemple   ');						-- '   Exemple' SELECT TRIM(BOTH 'x' FROM 'xxxExemplexxx');			-- 'Exemple' SELECT TRIM(LEADING 'x' FROM 'xxxExemplexxx');		-- 'Exemplexxx' SELECT LTRIM('xxxExemplexxx', 'x');					-- 'Exemplexxx' SELECT TRIM(TRAILING 'x' FROM 'xxxExemplexxx'); 	-- 'xxxExemple' SELECT RTRIM('xxxExemple', 'x');					-- 'Exemplexxx'
Select
  TRIM (' Word  ') LTRIM(RTRIM(ColumnName))
SELECT
  RTRIM(LTRIM(' Word '))
SELECT
  REPLACE(' Hello World ', ' ')


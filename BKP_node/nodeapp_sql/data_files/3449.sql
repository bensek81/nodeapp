3449

Tue Oct 12 2021 10:59:27 GMT+0100 (GMT+01:00)

 remove spaces sql server

SELECT
  REPLACE(' Hello World ', ' ', '')
SELECT
  TRIM('   Exemple   ');
-- 'Exemple' SELECT LTRIM('   Exemple   ');						-- 'Exemple   ' SELECT RTRIM('   Exemple   ');						-- '   Exemple' SELECT TRIM(BOTH 'x' FROM 'xxxExemplexxx');			-- 'Exemple' SELECT TRIM(LEADING 'x' FROM 'xxxExemplexxx');		-- 'Exemplexxx' SELECT LTRIM('xxxExemplexxx', 'x');					-- 'Exemplexxx' SELECT TRIM(TRAILING 'x' FROM 'xxxExemplexxx'); 	-- 'xxxExemple' SELECT RTRIM('xxxExemple', 'x');					-- 'Exemplexxx'
SELECT
  RTRIM(LTRIM(' Word '))
SELECT
  REPLACE(' Hello World ', ' ')


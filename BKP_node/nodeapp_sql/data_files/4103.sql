4103

Tue Oct 12 2021 11:00:33 GMT+0100 (GMT+01:00)

 sql rtrim

SELECT
  TRIM('   Exemple   ');
-- 'Exemple' SELECT LTRIM('   Exemple   ');						-- 'Exemple   ' SELECT RTRIM('   Exemple   ');						-- '   Exemple' SELECT TRIM(BOTH 'x' FROM 'xxxExemplexxx');			-- 'Exemple' SELECT TRIM(LEADING 'x' FROM 'xxxExemplexxx');		-- 'Exemplexxx' SELECT LTRIM('xxxExemplexxx', 'x');					-- 'Exemplexxx' SELECT TRIM(TRAILING 'x' FROM 'xxxExemplexxx'); 	-- 'xxxExemple' SELECT RTRIM('xxxExemple', 'x');					-- 'Exemplexxx'
SELECT
  RTRIM('SQL Tutorial     ') AS RightTrimmedString;


4519

Tue Oct 12 2021 11:01:16 GMT+0100 (GMT+01:00)

 trim sql oracle

SELECT
  TRIM('   Exemple   ')
FROM
  dual;
-- 'Exemple' SELECT LTRIM('   Exemple   ') FROM dual;					-- 'Exemple   ' SELECT RTRIM('   Exemple   ') FROM dual;					-- '   Exemple' SELECT TRIM(BOTH 'x' FROM 'xxxExemplexxx') FROM dual;		-- 'Exemple' SELECT TRIM(LEADING 'x' FROM 'xxxExemplexxx') FROM dual;	-- 'Exemplexxx' SELECT LTRIM('xxxExemplexxx', 'x') FROM dual;				-- 'Exemplexxx' SELECT TRIM(TRAILING 'x' FROM 'xxxExemplexxx') FROM dual; 	-- 'xxxExemple' SELECT RTRIM('xxxExemple', 'x') FROM dual;					-- 'Exemplexxx'


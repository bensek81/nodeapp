2314

Tue Oct 12 2021 10:57:31 GMT+0100 (GMT+01:00)

 mysql query to check record exists in database table or not

-- Returns 1 if exists, 0 else SELECT EXISTS(SELECT 1 FROM my_table WHERE text LIKE '%something%');  SELECT  	CASE  		WHEN EXISTS(SELECT 1 FROM my_table WHERE text LIKE '%something%') = 1 THEN     		'It exists'     	ELSE 'Does not exist' 	END;


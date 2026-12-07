509

Tue Oct 12 2021 10:54:26 GMT+0100 (GMT+01:00)

 check if record exists mysql

-- Returns 1 if exists, 0 else SELECT EXISTS(SELECT 1 FROM my_table WHERE text LIKE '%something%');  SELECT  	CASE  		WHEN EXISTS(SELECT 1 FROM my_table WHERE text LIKE '%something%') = 1 THEN     		'It exists'     	ELSE 'Does not exist' 	END;


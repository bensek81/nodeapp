4529

Tue Oct 12 2021 11:01:17 GMT+0100 (GMT+01:00)

 tsql case when

-- NOTE: this is for SQL-Oracle specifically  /* NB: Please like Mingles444 post, I derived this from him/her */  -- syntax: (Retrieved from grepper:Mingles444) CASE     WHEN condition1 THEN result1     WHEN condition2 THEN result2     WHEN conditionN THEN resultN     ELSE result END   -- example: SELECT  	CASE       WHEN (1+6 = 6) THEN 'A'       WHEN (1+6 = 7) THEN 'B'       WHEN (1+6 = 8) THEN 'C'       ELSE 'D' 	END  FROM DUAL;  -- OUTPUT: B
-- Syntax for SQL Server, Azure SQL Database and Azure Synapse Analytics    --Simple CASE expression:    CASE input_expression         WHEN when_expression THEN result_expression [ ...n ]         [ ELSE else_result_expression ]    END     --Searched CASE expression:   CASE        WHEN Boolean_expression THEN result_expression [ ...n ]         [ ELSE else_result_expression ]    END
/*CASE statements are used to create different outputs and is    used by SQL as a way to handle if-then logic.*/
SELECT
  column_name,
  CASE
    WHEN condition THEN 'Result_1'
    WHEN condition THEN 'Result_2'
    ELSE 'Result_3'
  END
FROM
  table_name;


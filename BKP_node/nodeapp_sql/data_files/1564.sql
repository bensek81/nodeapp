1564

Tue Oct 12 2021 10:56:15 GMT+0100 (GMT+01:00)

 if in sql

-- PL/SQL BEGIN     IF my_val = 1 THEN [...]     ELSE [...]     END IF; END; -- In a query (DUAL is for Oracle) SELECT CASE WHEN my_col = 1 THEN 'Ok' ELSE 'Ko' END AS my_result FROM DUAL;
IF Boolean_expression BEGIN -- Statement block executes when the Boolean expression is TRUE END ELSE BEGIN     -- Statement block executes when the Boolean expression is FALSE END


2124

Tue Oct 12 2021 10:57:12 GMT+0100 (GMT+01:00)

 mysql execute query if condition

-- PL/SQL BEGIN     IF my_val = 1 THEN [...]     ELSE [...]     END IF; END; -- In a query SELECT CASE WHEN my_col = 1 THEN 'Ok' ELSE 'Ko' END AS my_result;


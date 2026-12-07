2203

Tue Oct 12 2021 10:57:20 GMT+0100 (GMT+01:00)

 mysql if statement

IF condition1 THEN     statements; ELSEIF condition2 THEN # OPTIONAL 	statements; ELSE # OPTIONAL     statements; END IF;
-- PL/SQL BEGIN     IF my_val = 1 THEN [...]     ELSE [...]     END IF; END; -- In a query SELECT CASE WHEN my_col = 1 THEN 'Ok' ELSE 'Ko' END AS my_result;
IF condition THEN    statements; ELSE    else-statements; END IF;
SELECT  `id` ,  `naam`  FROM  `klanten`  WHERE IF(`email` != '', `email`, `email2`) LIKE  '%@domain.nl%'
   IF(condition, value_if_true, value_if_false)
SELECT IF(500<1000, "YES", "NO");


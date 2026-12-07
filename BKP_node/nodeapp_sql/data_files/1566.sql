1566

Tue Oct 12 2021 10:56:15 GMT+0100 (GMT+01:00)

 if mysql

IF condition1 THEN     statements; ELSEIF condition2 THEN # OPTIONAL 	statements; ELSE # OPTIONAL     statements; END IF;
-- PL/SQL BEGIN     IF my_val = 1 THEN [...]     ELSE [...]     END IF; END; -- In a query SELECT CASE WHEN my_col = 1 THEN 'Ok' ELSE 'Ko' END AS my_result;
IF condition THEN    statements; ELSE    else-statements; END IF;
SELECT IF(500<1000, "YES", "NO");
   IF(condition, value_if_true, value_if_false)
//Syntax SELECT * FROM `tableName` WHERE `ColumnName` IN (Value1,Value1,Value1);  //Example: SELECT * FROM `members` WHERE `membership_number` IN (1,2,3);


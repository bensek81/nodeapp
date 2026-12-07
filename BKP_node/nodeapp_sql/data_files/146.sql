146

Tue Oct 12 2021 10:53:47 GMT+0100 (GMT+01:00)

 MySQL AND Operator

SELECT * FROM `tableName` WHERE `ColumnName` IN (1,2,3);
The AND operator is a logical operator that combines two or more Boolean expressions and returns true only if both expressions evaluate to true. The AND operator returns false if one of the two expressions evaluate to false.  Here is the syntax of the AND operator:  SELECT      customername,      country,      state FROM     customers WHERE     country = 'USA' AND state = 'CA';


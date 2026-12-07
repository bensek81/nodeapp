1556

Tue Oct 12 2021 10:56:14 GMT+0100 (GMT+01:00)

 identity column in sql server

SELECT
  IDENT_CURRENT('Pets') AS Result;
/* To explicitly supply a value for identity column*/
/*first turn on identity_insert  set  identity_insert (Table_Name) on*/
SET
  IDENTITY_INSERT (Table_Name) ON
  /*In the insert query specify the column's list insert into table*/
INSERT INTO
  (Table_Name) (Identity_Column, col2, col3,...)
VALUES
  (Identity_Value, val2, val3,...)
  /* Now set the identity_insert set off*/
SET
  IDENTITY_INSERT (Table_Name) OFF


3884

Tue Oct 12 2021 11:00:11 GMT+0100 (GMT+01:00)

 sql doesn't contain

/*Return data with the exception of the identified values*/
SELECT
  COLUMN1,
  COLUMN2...FROM SCHEMA_NAME.TABLE_NAME
WHERE
  NOT (COLUMN1 LIKE '%VALUE%');


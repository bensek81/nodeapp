3778

Tue Oct 12 2021 11:00:00 GMT+0100 (GMT+01:00)

 sql check if column exists

IF COL_LENGTH('<table_name>', '<column_name>') IS NULL BEGIN --column doesnot exists, so, add column here 	ALTER TABLE <table_name> ADD <column_name> BIT NOT NULL DEFAULT(0) END
* Using the below query,
You can check whether the table1 has a column named "id" SHOW COLUMNS
FROM
  table1 LIKE 'id'


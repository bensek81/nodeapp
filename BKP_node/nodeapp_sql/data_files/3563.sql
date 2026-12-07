3563

Tue Oct 12 2021 10:59:38 GMT+0100 (GMT+01:00)

 select all columns except one sql

/* Get the data into a temp table */
SELECT
  * INTO # TempTable
FROM
  YourTable
  /* Drop the columns that are not needed */
ALTER TABLE
  # TempTable DROP COLUMN ColumnToDrop
  /* Get results and drop temp table */
SELECT
  *
FROM
  # TempTable DROP TABLE # TempTable


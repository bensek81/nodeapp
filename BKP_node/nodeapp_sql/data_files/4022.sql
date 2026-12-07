4022

Tue Oct 12 2021 11:00:24 GMT+0100 (GMT+01:00)

 sql not null

SELECT
  column_name
FROM
  table_name
WHERE
  column_name IS NOT NULL;
SELECT
  column_names
FROM
  table_name
WHERE
  column_name IS NOT NULL;
SELECT
  column_name
FROM
  table_name
WHERE
  column_name IS NULL;
SELECT
  *
FROM
  my_table
WHERE
  my_column IS NOT NULL;
SELECT
  FIRST_NAME,
  MANAGER_ID
FROM
  EMPLOYEES
WHERE
  MANAGER_ID IS NOT NULL;
ALTER TABLE
  ime_tabele ALTER stolpec
SET
  NOT NULL;


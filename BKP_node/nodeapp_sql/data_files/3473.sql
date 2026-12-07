3473

Tue Oct 12 2021 10:59:29 GMT+0100 (GMT+01:00)

 replace mysql

UPDATE
  users
SET
  first_name = REPLACE (first_name, 'search', 'replace_with')
where
  id > 0;
UPDATE
  table_name
SET
  column_name = REPLACE(
    column_name,
    'text to find',
    'text to replace with'
  )
WHERE
  column_name LIKE '%text to find%';
REPLACE(str, find_string, replace_with)
UPDATE
  ` table `
SET
  ` column ` = replace(` column `, 'find text', 'replace text')
UPDATE
  products
SET
  productDescription = REPLACE(productDescription, 'abuot', 'about');
# REPLACE(string, from_string, new_string)
SELECT
  REPLACE(myText, "a", "b") as myText
FROM
  tableText;


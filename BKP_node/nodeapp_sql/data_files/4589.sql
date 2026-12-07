4589

Tue Oct 12 2021 11:01:23 GMT+0100 (GMT+01:00)

 update part of a string in mysql

UPDATE
  table
SET
  field = REPLACE(field, 'string', 'anothervalue')
WHERE
  field LIKE '%string%';
SELECT
  Country,
  REPLACE(Country, 'States', 'Kingdom')
FROM
  Persons;
UPDATE
  tableName
SET
  Country = REPLACE(Country, 'States', 'Kingdom') -- if Country = 'United States' -- After replace = 'United Kingdom'


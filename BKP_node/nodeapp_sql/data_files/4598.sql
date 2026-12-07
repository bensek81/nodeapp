4598

Tue Oct 12 2021 11:01:24 GMT+0100 (GMT+01:00)

 update substring in mysql

SELECT
  Country,
  REPLACE(Country, 'States', 'Kingdom')
FROM
  Persons;
UPDATE
  tableName
SET
  Country = REPLACE(Country, 'States', 'Kingdom') -- if Country = 'United States' -- After replace = 'United Kingdom'


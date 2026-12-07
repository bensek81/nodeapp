3889

Tue Oct 12 2021 11:00:11 GMT+0100 (GMT+01:00)

 sql drop default

ALTER TABLE
  [ TheTable ] DROP CONSTRAINT [ TheDefaultConstraint ] Removes a default value for a column.Example (MySQL): Removes the default value
from
  the & lsquo;
name & rsquo;
column in the & lsquo;
products & rsquo;
table.ALTER TABLE products
ALTER COLUMN
  name DROP DEFAULT;


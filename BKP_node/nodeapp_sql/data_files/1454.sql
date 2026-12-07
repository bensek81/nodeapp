1454

Tue Oct 12 2021 10:56:02 GMT+0100 (GMT+01:00)

 how to remove identity from a column in sql server

If you need to keep the data,
but remove the IDENTITY column,
you will need to: Create a new column.Transfer the data
from
  the existing IDENTITY column to the new column.Drop the existing IDENTITY column.Rename the new column to the original column name.


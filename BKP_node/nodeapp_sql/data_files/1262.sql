1262

Tue Oct 12 2021 10:55:42 GMT+0100 (GMT+01:00)

 how to combine first and last nae into one columb sql

select
  CONCAT(FirstName, ' ', MiddleName, ' ', Lastname) as Name
from
  TableName


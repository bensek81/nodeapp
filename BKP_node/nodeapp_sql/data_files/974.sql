974

Tue Oct 12 2021 10:55:13 GMT+0100 (GMT+01:00)

 error code 1215 cannot add foreign key constraint

Try this if are data in one
or more tables
from
  foreign key references
set
  foreign_key_checks = 0;
Else it is a problem in forign key parameters (references parameters)


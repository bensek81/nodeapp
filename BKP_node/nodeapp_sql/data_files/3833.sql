3833

Tue Oct 12 2021 11:00:06 GMT+0100 (GMT+01:00)

 sql create table with datetime automatically

CREATE TABLE myTable (
  col1 int,
  createdDate datetime DEFAULT(getdate()),
  updatedDate datetime DEFAULT(getdate())
)


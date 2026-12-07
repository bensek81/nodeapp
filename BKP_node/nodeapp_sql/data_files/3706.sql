3706

Tue Oct 12 2021 10:59:52 GMT+0100 (GMT+01:00)

 space not removing from column in sql

update
  thetable
set
  thecolumn = rtrim(replace(thecolumn, char(160), char(32)))


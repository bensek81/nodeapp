4086

Tue Oct 12 2021 11:00:31 GMT+0100 (GMT+01:00)

 sql remove first character from string

UPDATE
  MyTable
SET
  MyColumn = RIGHT(MyColumn, LEN(MyColumn) - 1);


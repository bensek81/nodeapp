2487

Tue Oct 12 2021 10:57:47 GMT+0100 (GMT+01:00)

 mysql update add to existing value

mysql >
UPDATE
  tableName
SET
  sometotal = sometotal + 10
WHERE
  Id = 4;
UPDATE
  [ LOW_PRIORITY ] [ IGNORE ] table_name
SET
  column_name1 = expr1,
  column_name2 = expr2,
...[
WHERE
  condition ];
-- Things in brackets are optional -- IGNORE modifier updates rows even if errors occur (ie: the rows that cause errors are simply not updated) UPDATE [IGNORE] table_name  SET      column_name1 = expr1,     column_name2 = expr2,     ... [WHERE      condition]; -- WHERE tells us which rows to update based on said condition


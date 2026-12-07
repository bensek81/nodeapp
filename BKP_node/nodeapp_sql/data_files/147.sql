147

Tue Oct 12 2021 10:53:47 GMT+0100 (GMT+01:00)

 MySQL DELETE JOIN

MySQL also allows you to use the
INNER JOIN clause in the DELETE statement to delete rows
from
  a table
  and the matching rows in another table.For example,
  to delete rows
from
  both T1
  and T2 tables that meet a specified condition,
  you use the following statement: DELETE T1,
  T2
FROM
  T1
  INNER JOIN T2 ON T1.key = T2.key
WHERE
  condition;
Notice that you put table names T1
and T2 between the DELETE
and
FROM
  keywords.If you omit T1 table,
  the DELETE statement only deletes rows in T2 table.Similarly,
  if you omitT2 table,
  the DELETE statement will delete only rows in T1 table.The expression T1.key = T2.key specifies the condition for matching rows between T1 andT2 tables that will be deleted.The condition in the
WHERE
  clause determine rows in the T1
  and T2 that will be deleted.


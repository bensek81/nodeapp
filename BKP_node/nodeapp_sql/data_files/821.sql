821

Tue Oct 12 2021 10:54:57 GMT+0100 (GMT+01:00)

 delete all records from table except sql

DELETE FROM
  table_name;
delete from
  yourTableName
where
  yourColumnName NOT IN(
    & lsquo;
yourValue1 & rsquo;
,
& lsquo;
yourValue2 & rsquo;
,
& lsquo;
yourValue3 & rsquo;
,
.........N
);
DELETE FROM
  my_table
WHERE
  col1 > 2;
DELETE FROM
  my_table
WHERE
  col1 IS NOT NULL;


1609

Tue Oct 12 2021 10:56:19 GMT+0100 (GMT+01:00)

 index in mysql

create index your_index_name on your_table_name(your_column_name) using HASH;
or create index your_index_name on your_table_name(your_column_name) using BTREE;
Ex.Explain
select
  *
from
  user
where
  name = & lsquo;
kinjal & rsquo;
# here explain is used for finding that how much time it takes to find name,
how much rows in search.Indexes are used to find rows with specific column
values
  quickly.Without an index,
  MySQL must begin with the first row
  and then read through the entire table to find the relevant rows.The larger the table,
  the more this costs.SELECT *
FROM
  table1 USE INDEX (col1_index, col2_index)
WHERE
  col1 = 1
  AND col2 = 2
  AND col3 = 3;


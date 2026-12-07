1931

Tue Oct 12 2021 10:56:51 GMT+0100 (GMT+01:00)

 mysql alter table add index

ALTER TABLE
  TABLE_NAME
ADD
  INDEX ` index_name ` (` column_name `) # index_name will identify your index for future reference CREATE INDEX index_name ON table_name (column_name);
create index your_index_name on your_table_name(your_column_name) using HASH;
or create index your_index_name on your_table_name(your_column_name) using BTREE;


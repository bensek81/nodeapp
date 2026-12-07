2699

Tue Oct 12 2021 10:58:09 GMT+0100 (GMT+01:00)

 oracle create index

CREATE INDEX my_index_name ON my_table (colName) TABLESPACE my_tablespace;
-- Default tablespace is USER CREATE INDEX my_index_name ON my_table (trunc(myDateCol)); -- With parallelism CREATE INDEX my_index_name ON my_table (colName) PARALLEL 8;
CREATE INDEX new_index_name ON table_name (column_name)


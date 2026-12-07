957

Tue Oct 12 2021 10:55:11 GMT+0100 (GMT+01:00)

 duplicate table with data

-- Copy a table (datas, columns and storage parameters) CREATE TABLE my_new_table AS SELECT * FROM my_source_table; -- Use NOLOGGING, and PARALLEL if allowed for faster copy CREATE TABLE my_new_table     PARALLEL 10 NOLOGGING AS SELECT /*+ parallel(10) */ * FROM my_source_table; -- To create an empty table: CREATE TABLE my_new_table AS SELECT * FROM my_source_table 	WHERE rownum = 0;


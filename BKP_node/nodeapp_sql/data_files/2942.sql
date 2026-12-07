2942

Tue Oct 12 2021 10:58:34 GMT+0100 (GMT+01:00)

 oracle sql copy table without data

-- Copy datas and structure: CREATE TABLE new_table AS SELECT * FROM my_table; -- Copy structure only: CREATE TABLE new_table AS SELECT * FROM my_table WHERE 1=0;


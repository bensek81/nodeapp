59

Tue Oct 12 2021 09:53:39 GMT+0000 (temps universel coordonné)

 Create table from another table

CREATE TABLE new_table_name AS SELECT * FROM existing_table_name WHERE 0
SQL > CREATE TABLE SALARY AS SELECT ID, SALARY FROM CUSTOMERS;
SELECT * INTO newtable FROM oldtable WHERE 1 = 0;


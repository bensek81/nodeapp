1292

Tue Oct 12 2021 10:55:45 GMT+0100 (GMT+01:00)

 how to create nested table in sql

CREATE
OR REPLACE TYPE my_tab_t AS TABLE OF VARCHAR2(30);
/ CREATE TABLE nested_table (id NUMBER, col1 my_tab_t) NESTED TABLE col1 STORE AS col1_tab;


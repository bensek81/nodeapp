3221

Tue Oct 12 2021 10:59:03 GMT+0100 (GMT+01:00)

 postgresql auto increment

ALTER SEQUENCE product_id_seq RESTART WITH 1453 CREATE TABLE table_name(id SERIAL);
Code language: SQL (Structured Query Language) (sql) CREATE SEQUENCE cateogry_id_seq;
ALTER TABLE
  category
ALTER COLUMN
  category_id
SET
  DEFAULT nextval('cateogry_id_seq');


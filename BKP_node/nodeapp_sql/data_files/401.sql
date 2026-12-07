401

Tue Oct 12 2021 10:54:15 GMT+0100 (GMT+01:00)

 auto increment psql not primary key

CREATE SEQUENCE cateogry_id_seq;
ALTER TABLE
  category
ALTER COLUMN
  category_id
SET
  DEFAULT nextval('cateogry_id_seq');


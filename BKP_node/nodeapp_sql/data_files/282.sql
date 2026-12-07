282

Tue Oct 12 2021 10:54:01 GMT+0100 (GMT+01:00)

 add column in sql

ALTER TABLE
  Customers
ADD
  Email varchar(255);
ALTER TABLE
  table_name
ADD
  column_name datatype;
--example ALTER TABLE Customers ADD Email varchar(255);
ALTER TABLE
  table_name
ADD
  column_name varchar(50);
ALTER TABLE
  table_name
ALTER COLUMN
  column_name new_data_type(size);
ALTER TABLE
  table_name
ADD
  column_name datatype;
ALTER TABLE
  ` fb_banners `
ADD
  ` city_id ` BIGINT(20) UNSIGNED NULL DEFAULT NULL AFTER ` BannerID `,
ADD
  INDEX ` Foreign_city_id_banners ` (` city_id `) USING BTREE,
ADD
  CONSTRAINT ` Foreign_city_id_banners ` FOREIGN KEY (` city_id `) REFERENCES ` foodsafari `.` fb_cities ` (` id `) ON
UPDATE
  CASCADE ON DELETE CASCADE;


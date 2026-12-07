299

Tue Oct 12 2021 10:54:03 GMT+0100 (GMT+01:00)

 add new column in sql with foreign key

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


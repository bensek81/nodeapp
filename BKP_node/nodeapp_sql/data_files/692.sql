692

Tue Oct 12 2021 10:54:44 GMT+0100 (GMT+01:00)

 create sequence if not exists postgres

CREATE SEQUENCE IF NOT EXISTS tbl_field_seq;
IF EXISTS (
  SELECT
    0
  FROM
    pg_class
  where
    relname = '<my sequence name here>'
) THEN --stuff here END IF;


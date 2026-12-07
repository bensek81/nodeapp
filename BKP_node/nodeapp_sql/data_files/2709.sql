2709

Tue Oct 12 2021 10:58:10 GMT+0100 (GMT+01:00)

 oracle create sequence

CREATE SEQUENCE schema.seq_name MINVALUE 1 INCREMENT BY 1 START WITH 1 CACHE 1000 ORDER;
GRANT
SELECT
  ON schema.seq_name TO user_name;


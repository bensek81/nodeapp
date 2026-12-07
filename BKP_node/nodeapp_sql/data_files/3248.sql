3248

Tue Oct 12 2021 10:59:07 GMT+0100 (GMT+01:00)

 postgresql default value boolean

ALTER TABLE
  users
ADD
  COLUMN "priv_user" BOOLEAN NOT NULL DEFAULT FALSE;


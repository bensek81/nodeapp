3218

Tue Oct 12 2021 10:59:02 GMT+0100 (GMT+01:00)

 postgresql alter table add boolean column

ALTER TABLE
  users
ADD
  COLUMN "priv_user" BOOLEAN NOT NULL DEFAULT FALSE;


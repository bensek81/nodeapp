3200

Tue Oct 12 2021 10:59:00 GMT+0100 (GMT+01:00)

 postgres set default value

ALTER TABLE
  ONLY users
ALTER COLUMN
  lang
SET
  DEFAULT 'en_GB';
ALTER TABLE
  users
ADD
  COLUMN "priv_user" BOOLEAN NOT NULL DEFAULT FALSE;
score INTEGER DEFAULT 1
/* The variable name is score, and the default value for it is 1 */


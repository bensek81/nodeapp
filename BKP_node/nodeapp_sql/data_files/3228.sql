3228

Tue Oct 12 2021 10:59:04 GMT+0100 (GMT+01:00)

 postgresql change default value

ALTER TABLE
  ONLY users
ALTER COLUMN
  lang
SET
  DEFAULT 'en_GB';


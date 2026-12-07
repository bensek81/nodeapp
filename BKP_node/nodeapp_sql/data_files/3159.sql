3159

Tue Oct 12 2021 10:58:56 GMT+0100 (GMT+01:00)

 postgres default value

ALTER TABLE
  ONLY users
ALTER COLUMN
  lang
SET
  DEFAULT 'en_GB';
ALTER TABLE
  your_tble
ADD
  COLUMN your_col VARCHAR(8) DEFAULT 'sometext';
score INTEGER DEFAULT 1
/* The variable name is score, and the default value for it is 1 */


1976

Tue Oct 12 2021 10:56:56 GMT+0100 (GMT+01:00)

 mysql change timestamp on update

ALTER TABLE
  whatevertable CHANGE whatevercolumn whatevercolumn TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON
UPDATE
  CURRENT_TIMESTAMP;


2219

Tue Oct 12 2021 10:57:21 GMT+0100 (GMT+01:00)

 mysql insert into if not exists

INSERT INTO
  table_listnames (name, address, tele)
SELECT
  *
FROM
  (
    SELECT
      'Unknown' AS name,
      'Unknown' AS address,
      '022' AS tele
  ) AS tmp
WHERE
  NOT EXISTS (
    SELECT
      name
    FROM
      table_listnames
    WHERE
      name = 'Rupert'
  )
LIMIT
  1;
INSERT INTO
  table_name (firstname, lastname)
SELECT
  'NEW FIRSTNAME',
  'NEW LASTNAME'
FROM
  DUAL
WHERE
  NOT EXISTS(
    SELECT
      1
    FROM
      table_name
    WHERE
      firstname = 'NEW FIRSTNAME'
      AND lastname = 'NEW LASTNAME'
  )
LIMIT
  1;
INSERT IGNORE INTO companies (id, full_name, address, phone_number)
VALUES
  (
    1,
    'Apple',
    '1 Infinite Loop, Cupertino, California',
    18002752273
  );
INSERT IGNORE INTO ` transcripts `
SET
  ` ensembl_transcript_id ` = 'ENSORGT00000000001',
  ` transcript_chrom_start ` = 12345,
  ` transcript_chrom_end ` = 12678;


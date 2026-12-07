2720

Tue Oct 12 2021 10:58:12 GMT+0100 (GMT+01:00)

 oracle current sequence value

SELECT
  LAST_NUMBER
FROM
  ALL_SEQUENCES
WHERE
  SEQUENCE_NAME = 'seq_name';


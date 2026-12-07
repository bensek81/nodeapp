3372

Tue Oct 12 2021 10:59:19 GMT+0100 (GMT+01:00)

 psql get sequences

# Get all sequences
SELECT
  c.relname
FROM
  pg_class c
WHERE
  c.relkind = 'S';
# Get last value of a sequence
SELECT
  last_value
FROM
  test_id_seq;


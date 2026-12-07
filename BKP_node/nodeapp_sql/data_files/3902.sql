3902

Tue Oct 12 2021 11:00:13 GMT+0100 (GMT+01:00)

 sql escape quote

DECLARE @ my_table TABLE ([ value ] VARCHAR(200))
INSERT INTO
  @ my_table
VALUES
  ('hi, my name''s tim.')
SELECT
  *
FROM
  @ my_table


976

Tue Oct 12 2021 10:55:13 GMT+0100 (GMT+01:00)

 escape qouble quotes SQL

DECLARE @ my_table TABLE ([ value ] VARCHAR(200))
INSERT INTO
  @ my_table
VALUES
  ('hi, my name''s tim.')
SELECT
  *
FROM
  @ my_table "I asked my son's teacher, \"How is my son doing now?\""


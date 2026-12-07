287

Tue Oct 12 2021 10:54:02 GMT+0100 (GMT+01:00)

 add computed column to table sql server

ALTER TABLE
  persons
ADD
  full_name AS (first_name + ' ' + last_name) PERSISTED;


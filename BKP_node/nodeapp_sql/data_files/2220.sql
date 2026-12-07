2220

Tue Oct 12 2021 10:57:21 GMT+0100 (GMT+01:00)

 mysql insert on dupèlicate

INSERT INTO
  table_name(c1)
VALUES
(c1) ON DUPLICATE KEY
UPDATE
  c1 =
VALUES
(c1) + 1;


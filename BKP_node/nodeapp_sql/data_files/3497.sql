3497

Tue Oct 12 2021 10:59:31 GMT+0100 (GMT+01:00)

 return insert results in POSTGRESQL

# to
select
  specific columns
INSERT INTO
  users (firstname, lastname)
VALUES
  ('Joe', 'Cool') RETURNING id,
  firstname;
# to return every column
INSERT INTO
  users (firstname, lastname)
VALUES
  ('Joe', 'Cool') RETURNING *;


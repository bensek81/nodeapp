3951

Tue Oct 12 2021 11:00:18 GMT+0100 (GMT+01:00)

 sql indexes

CREATE INDEX Creates an index named & lsquo;
idx_test & rsquo;
on the first_name
and surname columns of the users table.In this instance,
duplicate
values
  are allowed.CREATE INDEX idx_test ON users (first_name, surname);
CREATE UNIQUE INDEX Creates an index named & lsquo;
idx_test & rsquo;
on the first_name
and surname columns of the users table.In this instance,
duplicate
values
  are allowed.CREATE UNIQUE INDEX idx_test ON users (first_name, surname);
DROP INDEX Creates an index named & lsquo;
idx_test & rsquo;
on the first_name
and surname columns of the users table.In this instance,
duplicate
values
  are allowed.ALTER TABLE users DROP INDEX idx_test;


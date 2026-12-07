3364

Tue Oct 12 2021 10:59:18 GMT+0100 (GMT+01:00)

 psql create table foreign keys

# id_user is the primary key of the table users: create table lists(
  id_list serial not null primary key,
  id_user int references users(id_user),
  is_temp int
);


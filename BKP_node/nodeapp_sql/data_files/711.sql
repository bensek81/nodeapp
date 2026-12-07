711

Tue Oct 12 2021 10:54:46 GMT+0100 (GMT+01:00)

 create table postgresql foreign key

CREATE TABLE so_items (
  so_id INTEGER,
...FOREIGN KEY (so_id) REFERENCES so_headers (id)
);
# id_user is the primary key of the table users: create table lists(
  id_list serial not null primary key,
  id_user int references users(id_user),
  is_temp int
);


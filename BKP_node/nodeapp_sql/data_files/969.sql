969

Tue Oct 12 2021 10:55:13 GMT+0100 (GMT+01:00)

 enum mysql

create table users(
  id int unsigned auto_increment,
  name varchar(30) not null,
  email char(30),
  telephone varchar(15),
  password varchar(10),
  user_type enum('manager', 'user'),
  primary key(email)
);


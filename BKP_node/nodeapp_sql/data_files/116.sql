116

Tue Oct 12 2021 10:53:44 GMT+0100 (GMT+01:00)

 How do I insert a blob in SQL?

create table a(id integer, item blob);
insert into
  a
values
(3, FILE_READ('file.dat'));


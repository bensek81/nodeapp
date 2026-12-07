116

Tue Oct 12 2021 09:53:44 GMT+0000 (temps universel coordonné)

 How do I insert a blob in SQL?

create table a(id integer, item blob);
insert into a values(3, FILE_READ('file.dat'));


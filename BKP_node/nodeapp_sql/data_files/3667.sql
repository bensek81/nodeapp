3667

Tue Oct 12 2021 10:59:48 GMT+0100 (GMT+01:00)

 show databases mysql docker

First,
go inside docker container,
run below command docker exec - it mysql_container_name mysql - uroot - p
where
  & ldquo;
root & rdquo;
is the username for MySQL database.After running above command it will ask you a password.Then
Select
  Database,
  run below command USE Name - Of - The - Database get the list of all tables.show tables;


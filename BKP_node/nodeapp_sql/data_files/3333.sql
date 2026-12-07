3333

Tue Oct 12 2021 10:59:15 GMT+0100 (GMT+01:00)

 postgresql user permissions to database

sudo - u postgres psqlpostgres = # create database mydb;
postgres = # create user myuser with encrypted password 'mypass';
postgres = # grant all privileges on database mydb to myuser;
sudo - u postgres psqlpostgres = # create database mydb;
postgres = # create user myuser with encrypted password 'mypass';
postgres = # grant all privileges on database mydb to myuser;


681

Tue Oct 12 2021 10:54:43 GMT+0100 (GMT+01:00)

 create new user in postgres

sudo - u postgres psql postgres = # create database mydb;
postgres = # create user myuser with encrypted password 'mypass';
postgres = # grant all privileges on database mydb to myuser;
CREATE DATABASE yourdbname;
CREATE USER youruser WITH ENCRYPTED PASSWORD 'yourpass';
GRANT ALL PRIVILEGES ON DATABASE yourdbname TO youruser;
CREATE USER visualscrapy WITH PASSWORD '123456';
# it will create the new user in postgres $ sudo - u postgres createuser < username > $ sudo - u postgres createdb < dbname > dropuser username


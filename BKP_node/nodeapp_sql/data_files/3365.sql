3365

Tue Oct 12 2021 10:59:18 GMT+0100 (GMT+01:00)

 psql create user

sudo - u postgres psql postgres = # create database mydb;
postgres = # create user myuser with encrypted password 'mypass';
postgres = # grant all privileges on database mydb to myuser;
CREATE DATABASE yourdbname;
CREATE USER youruser WITH ENCRYPTED PASSWORD 'yourpass';
GRANT ALL PRIVILEGES ON DATABASE yourdbname TO youruser;
# https: / / www.postgresql.org / docs / 8.0 / sql - createuser.html CREATE USER < username > WITH PASSWORD '<password>' VALID UNTIL '<date here>';
CREATE USER visualscrapy WITH PASSWORD '123456';
# it will create the new user in postgres CREATE USER jonathan;
CREATE USER davide WITH PASSWORD 'jw8s0F4';
CREATE USER miriam WITH PASSWORD 'jw8s0F4' VALID UNTIL '2005-01-01';
CREATE USER manuel WITH PASSWORD 'jw8s0F4' CREATEDB;
psql = # grant all privileges on database < dbname > to < username >


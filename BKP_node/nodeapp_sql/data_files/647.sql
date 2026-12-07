647

Tue Oct 12 2021 10:54:39 GMT+0100 (GMT+01:00)

 create and attach user to a postgresql database

GRANT ALL PRIVILEGES ON DATABASE yourdbname TO youruser;
sudo - u postgres psqlpostgres = # create database mydb;
postgres = # create user myuser with encrypted password 'mypass';
postgres = # grant all privileges on database mydb to myuser;
psql = # grant all privileges on database < dbname > to < username >


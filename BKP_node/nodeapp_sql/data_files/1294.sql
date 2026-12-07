1294

Tue Oct 12 2021 10:55:45 GMT+0100 (GMT+01:00)

 how to create new user and database postgresql in ubuntu

CREATE DATABASE yourdbname;
CREATE USER youruser WITH ENCRYPTED PASSWORD 'yourpass';
GRANT ALL PRIVILEGES ON DATABASE yourdbname TO youruser;
$ sudo - u postgres createuser < username > $ sudo - u postgres psqlpsql = # alter user < username > with encrypted password '<password>';
$ sudo - u postgres createdb < dbname >


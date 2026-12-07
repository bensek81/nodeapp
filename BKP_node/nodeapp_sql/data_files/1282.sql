1282

Tue Oct 12 2021 10:55:44 GMT+0100 (GMT+01:00)

 how to create a new user in postgresql

CREATE DATABASE yourdbname;
CREATE USER youruser WITH ENCRYPTED PASSWORD 'yourpass';
GRANT ALL PRIVILEGES ON DATABASE yourdbname TO youruser;
$ sudo - u postgres psqlpsql = # alter user < username > with encrypted password '<password>';
$ sudo - u postgres createdb < dbname >


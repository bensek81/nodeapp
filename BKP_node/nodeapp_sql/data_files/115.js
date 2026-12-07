115

Tue Oct 12 2021 09:53:44 GMT+0000 (temps universel coordonné)

 How do I add a user to a postgres database? cli

# https: //www.postgresql.org/docs/8.0/sql-createuser.html CREATE USER <username> WITH PASSWORD '<password>' VALID UNTIL '<date here>';
    GRANT ALL PRIVILEGES ON DATABASE yourdbname TO youruser;
psql = # grant all privileges on database < dbname > to < username >


115

Tue Oct 12 2021 10:53:44 GMT+0100 (GMT+01:00)

 How do I add a user to a postgres database? cli

# https: / / www.postgresql.org / docs / 8.0 / sql - createuser.html CREATE USER < username > WITH PASSWORD '<password>' VALID UNTIL '<date here>';
GRANT ALL PRIVILEGES ON DATABASE yourdbname TO youruser;
psql = # grant all privileges on database < dbname > to < username >


3354

Tue Oct 12 2021 10:59:17 GMT+0100 (GMT+01:00)

 psql: error: FATAL: role "postgres" does not exist

createuser - U postgres - s YOURUSERNAME createdb YOURUSERNAME template1 = # CREATE USER username WITH PASSWORD 'user_password';
template1 = # GRANT ALL PRIVILEGES ON DATABASE "user_database" to username;


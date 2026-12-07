3381

Tue Oct 12 2021 10:59:20 GMT+0100 (GMT+01:00)

 psql set access privileges

REVOKE ALL ON DATABASE example_database
FROM
  example_user;
GRANT CONNECT ON DATABASE example_database TO example_user;
GRANT
SELECT
  ON ALL TABLES IN SCHEMA public TO example_user;


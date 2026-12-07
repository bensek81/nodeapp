3129

Tue Oct 12 2021 10:58:53 GMT+0100 (GMT+01:00)

 postgre sql create table

-- Example table  CREATE TABLE accounts ( 	user_id serial PRIMARY KEY, 	username VARCHAR ( 50 ) UNIQUE NOT NULL, 	password VARCHAR ( 50 ) NOT NULL, 	email VARCHAR ( 255 ) UNIQUE NOT NULL, 	created_on TIMESTAMP NOT NULL,         last_login TIMESTAMP  );
CREATE TABLE cities (
  city_id serial PRIMARY KEY,
  city_name VARCHAR (255) NOT NULL,
  population INT NOT NULL CHECK (population >= 0)
);
CREATE TABLE films_recent AS
SELECT
  *
FROM
  films
WHERE
  date_prod >= '2002-01-01';


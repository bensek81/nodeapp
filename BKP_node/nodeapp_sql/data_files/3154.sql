3154

Tue Oct 12 2021 10:58:55 GMT+0100 (GMT+01:00)

 postgres create table

-- Example table  CREATE TABLE accounts ( 	user_id serial PRIMARY KEY, 	username VARCHAR ( 50 ) UNIQUE NOT NULL, 	password VARCHAR ( 50 ) NOT NULL, 	email VARCHAR ( 255 ) UNIQUE NOT NULL, 	created_on TIMESTAMP NOT NULL,         last_login TIMESTAMP  );
CREATE TABLE cities (
  city_id serial PRIMARY KEY,
  city_name VARCHAR (255) NOT NULL,
  population INT NOT NULL CHECK (population >= 0)
);
-- Basic table creation CREATE TABLE table_name(    column1 datatype,    column2 datatype,    column3 datatype,    .....    columnN datatype,    PRIMARY KEY( one or more columns ) );
CREATE TABLE table_name (
  column_name TYPE column_constraint,
  table_constraint table_constraint
) INHERITS existing_table_name;
CREATE TABLE films_recent AS
SELECT
  *
FROM
  films
WHERE
  date_prod >= '2002-01-01';
CREATE TABLE table_name (
  column_name1 col_type (field_length) column_constraints,
  column_name2 col_type (field_length),
  column_name3 col_type (field_length)
);


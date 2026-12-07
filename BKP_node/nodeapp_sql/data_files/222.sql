222

Tue Oct 12 2021 10:53:55 GMT+0100 (GMT+01:00)

 SQL create a new table

# Simple table describing a vehicle CREATE TABLE vehicle(
  # vehicleId: Unique ID for Primary Key.# This is how we will reference a record vehicleId INT NOT NULL,
  make VARCHAR(64),
  # String 64 chars max model VARCHAR(128),
  derivative VARCHAR(255),
  PRIMARY KEY(vehicleId)
);
#
Add
  a record
INSERT INTO
  vehicle
VALUES
(
    1000,
    'Volkswagen',
    'Golf',
    '1.5 TSI EVO Match Edition 5dr'
  );
CREATE TABLE table_name (
  column1 TYPE [ COLUMN CONSTRAINTS ],
  column2 TYPE [ COLUMN CONSTRAINTS ],
  column3 TYPE [ COLUMN CONSTRAINTS ],
  [ TABLE CONSTRAINTS...]
);
CREATE TABLE utilisateur (
  id INT PRIMARY KEY NOT NULL,
  nom VARCHAR(100),
  prenom VARCHAR(100),
  email VARCHAR(255),
  date_naissance DATE,
  pays VARCHAR(255),
  ville VARCHAR(255),
  code_postal VARCHAR(5),
  nombre_achat INT
) CREATE TABLE fact (
  id SERIAL PRIMARY KEY NOT NULL,
  type VARCHAR(255),
  text TEXT
);
SELECT
  * INTO newtable
FROM
  oldtable
WHERE
  1 = 0;


3832

Tue Oct 12 2021 11:00:06 GMT+0100 (GMT+01:00)

 sql create table

# Creates a Simple User table # Uses an auto - incrementing primary key as userId CREATE TABLE user (
  userId INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100),
  password VARCHAR(100)
) ENGINE = InnoDB;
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
CREATE TABLE Persons (
  PersonID int,
  LastName varchar(255),
  FirstName varchar(255),
  Address varchar(255),
  City varchar(255)
);
Creates a new table.Example: Creates a new table called & lsquo;
users & rsquo;
in the & lsquo;
websitesetup & rsquo;
database.CREATE TABLE users (
  id int,
  first_name varchar(255),
  surname varchar(255),
  address varchar(255),
  contact_number int
);
CREATE TABLE table_name (
  column1 datatype,
  column2 datatype,
  column3 datatype,
....
);
CREATE TABLE li_wedding (
  guest_id INT,
  last_name VARCHAR(255),
  first_name VARCHAR(255),
  attending BOOL,
  diet VARCHAR(255)
);


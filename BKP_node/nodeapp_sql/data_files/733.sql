733

Tue Oct 12 2021 10:54:48 GMT+0100 (GMT+01:00)

 creating a table in sql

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
CREATE TABLE table_name(
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  # String 255 chars max date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  longtext BLOB
);
/ / to create a table CREATE TABLE students (
  student_id number(4) primary key,
  last_name varchar2(30) NOT NULL,
  course_id number(4) NULL
);
/ / to insert value
INSERT INTO
  students
VALUES
  (200, 'Jones', 101);
INSERT INTO
  students
VALUES
  (201, 'Smith', 101);
INSERT INTO
  students VALUE (202, 'Lee', 102);
CREATE TABLE Persons (
  PersonID int,
  LastName varchar(255),
  FirstName varchar(255),
  Address varchar(255),
  City varchar(255)
);
/ / to create a table CREATE TABLE students (
  student_id number(4) primary key,
  last_name varchar2(30) NOT NULL,
  course_id number(4) NULL
);
/ / to insert value
INSERT INTO
  students
VALUES
  (200, 'Jones', 101);
INSERT INTO
  students
VALUES
  (201, 'Smith', 101);
INSERT INTO
  students VALUE (202, 'Lee', 102);


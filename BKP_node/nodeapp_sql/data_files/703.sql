703

Tue Oct 12 2021 10:54:45 GMT+0100 (GMT+01:00)

 create table in mysql

# Creates a Simple User table # Uses an auto - incrementing primary key as userId CREATE TABLE user (
  userId INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100),
  password VARCHAR(100)
) ENGINE = InnoDB;
CREATE TABLE IF NOT EXISTS tasks (
  task_id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  start_date DATE,
  due_date DATE,
  status TINYINT NOT NULL,
  priority TINYINT NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE = INNODB;
create table tutorials_tbl(
  tutorial_id INT NOT NULL AUTO_INCREMENT,
  tutorial_title VARCHAR(100) NOT NULL,
  tutorial_author VARCHAR(40) NOT NULL,
  submission_date DATE,
  PRIMARY KEY (tutorial_id)
);
# updated dec 2020 # Creates a Simple User table # Uses an auto - incrementing primary key as userId CREATE TABLE user (
  userId INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100),
  password VARCHAR(100)
) ENGINE = InnoDB;
CREATE TABLE DemoT (
  Personid int NOT NULL AUTO_INCREMENT,
  LastName varchar(111) NOT NULL,
  FirstName varchar(111),
  Age int,
  PRIMARY KEY (Personid)
);
The CREATE DATABASE statement is used to create a new SQL / MySQL database.Syntax CREATE DATABASE databasename;
CREATE DATABASE Example The following SQL statement creates a database called "testDB": Example CREATE DATABASE testDB;


706

Tue Oct 12 2021 10:54:46 GMT+0100 (GMT+01:00)

 create table mysql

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
create table tutorials_tbl(
  tutorial_id INT NOT NULL AUTO_INCREMENT,
  tutorial_title VARCHAR(100) NOT NULL,
  tutorial_author VARCHAR(40) NOT NULL,
  submission_date DATE,
  PRIMARY KEY (tutorial_id)
);
CREATE TABLE IF NOT EXISTS ` sys_user_details ` (
  user_detail_id INT(11) AUTO_INCREMENT,
  user_id INT(11),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(200) NOT NULL,
  education VARCHAR(100) DEFAULT NULL,
  skills VARCHAR(100) DEFAULT NULL,
  experience VARCHAR(100) DEFAULT NULL,
  CONSTRAINT PK_sys_user_details PRIMARY KEY (user_detail_id),
  CONSTRAINT FK_sys_user_details_user_id FOREIGN KEY (user_id) REFERENCES sys_user(user_id) ON
  UPDATE
    RESTRICT ON DELETE CASCADE
);


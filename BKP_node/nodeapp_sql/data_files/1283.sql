1283

Tue Oct 12 2021 10:55:44 GMT+0100 (GMT+01:00)

 how to create a sql database

CREATE DATABASE databasename;
CREATE TABLE example (
  id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE table songs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  artist TEXT,
  mood TEXT,
  duration INTEGER,
  released INTEGER
);
INSERT INTO
  songs (title, artist, mood, duration, released)
VALUES
  ("Bohemian Rhapsody", "Queen", "epic", 60, 1975);
INSERT INTO
  songs (title, artist, mood, duration, released)
VALUES
  ("Let it go", "Idina Menzel", "epic", 227, 2013);
INSERT INTO
  songs (title, artist, mood, duration, released)
VALUES
  ("I will survive", "Gloria Gaynor", "epic", 198, 1978);
INSERT INTO
  songs (title, artist, mood, duration, released)
VALUES
  ("Twist and Shout", "The Beatles", "happy", 152, 1963);
INSERT INTO
  songs (title, artist, mood, duration, released)
VALUES
  ("La Bamba", "Ritchie Valens", "happy", 166, 1958);
INSERT INTO
  songs (title, artist, mood, duration, released)
VALUES
  (
    "I will always love you",
    "Whitney Houston",
    "epic",
    273,
    1992
  );
INSERT INTO
  songs (title, artist, mood, duration, released)
VALUES
  ("Sweet Caroline", "Neil Diamond", "happy", 201, 1969);
INSERT INTO
  songs (title, artist, mood, duration, released)
VALUES
  (
    "Call me maybe",
    "Carly Rae Jepsen",
    "happy",
    193,
    2011
  );
SELECT
  *
FROM
  songs;
Creates a new database.Example: Creates a new database named & lsquo;
websitesetup & rsquo;
.CREATE DATABASE websitesetup;
SHOW DATABASES;
DROP DATABASE testDB;
USE DatabaseName;
SQL > CREATE TABLE CUSTOMERS(
  ID INT NOT NULL,
  NAME VARCHAR (20) NOT NULL,
  AGE INT NOT NULL,
  ADDRESS CHAR (25),
  SALARY DECIMAL (18, 2),
  PRIMARY KEY (ID)
);
DESC CUSTOMERS;
Create DATABASE HP;


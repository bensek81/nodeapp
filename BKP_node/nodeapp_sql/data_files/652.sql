652

Tue Oct 12 2021 10:54:40 GMT+0100 (GMT+01:00)

 create database in mysql

CREATE DATABASE ` mydb `;
CREATE TABLE ` my_table ` (
  my_table_id INT AUTO_INCREMENT,
  my_table_name VARCHAR(30) NOT NULL,
  my_foreign_key INT NOT NULL,
  my_tb_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  my_tb_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON
  UPDATE
    CURRENT_TIMESTAMP,
,
    # Any other properties here PRIMARY KEY(my_table_id),
    CONSTRAINT fk_name_of_parent_table FOREIGN KEY(my_foreign_key) REFERENCES parent_table(parent_table_column)
);
SHOW DATABASES;
CREATE DATABASE mydatabase CHARACTER
SET
  utf8mb4 COLLATE utf8mb4_general_ci;
CREATE DATABASE dbname;
mysql > CREATE DATABASE databaseName;
The CREATE DATABASE statement is used to create a new SQL / MySQL database.Syntax CREATE DATABASE databasename;
CREATE DATABASE Example The following SQL statement creates a database called "testDB": Example CREATE DATABASE testDB;
mysql - u username - p CREATE DATABASE dbname;


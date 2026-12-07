400

Tue Oct 12 2021 10:54:14 GMT+0100 (GMT+01:00)

 auto increment mysql

ALTER TABLE
  users AUTO_INCREMENT = 1001;
CREATE TABLE DemoT (
  Personid int NOT NULL AUTO_INCREMENT,
  LastName varchar(111) NOT NULL,
  FirstName varchar(111),
  Age int,
  PRIMARY KEY (Personid)
);
ALTER TABLE
  ` users `
ADD
  ` id ` INT NOT NULL AUTO_INCREMENT PRIMARY KEY
ALTER TABLE
  ` users `
ADD
  ` id ` INT NOT NULL AUTO_INCREMENT UNIQUE FIRST
ALTER TABLE
  User AUTO_INCREMENT = 1;
/* To insert into an auto incrementing field without specifing every column in the table, you can use the key word default in the place of the auto  incrementing column*/
INSERT INTO
  my_table
VALUES
(default, "test1", 222)
  /*VS */
INSERT INTO
  my_table(name, num)
VALUES
("test1", 222)
  /*Having to type out all of the column names except the auto incrementing one can be very tedious when you have many columns, just use the keyword defualt instead and you only have to type it once.
   SET @auto_increment=0; SELECT @auto_increment := @auto_increment+1 AS `No`;


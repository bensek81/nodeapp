503

Tue Oct 12 2021 10:54:25 GMT+0100 (GMT+01:00)

 check constraint in sql

ALTER TABLE
  < table >
ADD
  CONSTRAINT chk_val CHECK (col in ('yes', 'no', 'maybe')) CREATE TABLE Persons (
    ID int NOT NULL,
    LastName varchar(255) NOT NULL,
    FirstName varchar(255),
    Age int,
    City varchar(255),
    CONSTRAINT CHK_Person CHECK (
      Age >= 18
      AND City = 'Sandnes'
    )
  );
CREATE TABLE test(
  _id BIGINT PRIMARY KEY NOT NULL,
  decision NVARCHAR(5),
  CHECK (decision in ('yes', 'no', 'maybe'))
);
# For one column CREATE TABLE Persons (
  ID int NOT NULL,
  LastName varchar(255) NOT NULL,
  FirstName varchar(255),
  Age int CHECK (Age >= 18)
);
#
Add
  Check
ALTER TABLE
  Persons
ADD
  CONSTRAINT CHK_PersonAge CHECK (
    Age >= 18
    AND City = 'Sandnes'
  );
# Drop Check
ALTER TABLE
  Persons DROP CHECK CHK_PersonAge;
/*Adding Check constraint in sql server*/
ALTER TABLE
  (Table_Name)
ADD
  CONSTRAINT (Constraint_Name) CHECK (Boolean_Expression)


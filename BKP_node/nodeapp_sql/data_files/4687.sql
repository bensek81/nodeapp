4687

Tue Oct 12 2021 11:01:33 GMT+0100 (GMT+01:00)

 what is primary key

CREATE TABLE ` Donor ` (
  ` did ` int(50) NOT NULL,
  ` oid ` int(50) NOT NULL,
  ` dname ` varchar(50) NOT NULL,
  ` dblood ` varchar(50) NOT NULL,
  PRIMARY KEY (` did `, ` oid `)
);
Primary Key: It is unique column in every table in a database It can ONLY accept;
- nonduplicate
values
  - cannot be NULL Foreign Key: It is a column that comes
from
  a different table
  and using Foreign key tables are related each other It is the primary key of another table It can be duplicate
  or null for another table Unique Key: Only unique value
  and also can contain NULL PRIMARY KEY -- unique identifier for the entire row of record in a table    --  can not be null and must be unique
  PRIMARY KEY -- unique identifier for the entire row of record in a table               -- can not be null and must be unique
  Primary Key: It is unique column in every table in a database It can ONLY accept;
- nonduplicate
values
  - cannot be NULL CREATE TABLE Persons (
    Rollno int NOT NULL,
    FirstName varchar(255),
    LastName varchar(255),
    Age int,
    PRIMARY KEY (ID)
  );


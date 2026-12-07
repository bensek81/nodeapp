303

Tue Oct 12 2021 10:54:04 GMT+0100 (GMT+01:00)

 add primary key to database sql

alter table
  Persion
add
  primary key (persionId, Pname, PMID)
ALTER TABLE
  ` tblauto `
ADD
  PRIMARY KEY (` id `);
--
ALTER TABLE
  Production.TransactionHistoryArchive
ADD
  CONSTRAINT PK_TransactionHistoryArchive_TransactionID PRIMARY KEY CLUSTERED (TransactionID);
CREATE TABLE Persons (
  ID int NOT NULL,
  LastName varchar(255) NOT NULL,
  FirstName varchar(255),
  Age int,
  PRIMARY KEY (ID)
);


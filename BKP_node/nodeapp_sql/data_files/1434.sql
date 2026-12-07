1434

Tue Oct 12 2021 10:56:00 GMT+0100 (GMT+01:00)

 how to make multiple keys as primary in bdms

CREATE TABLE ` Donor ` (
  ` did ` int(50) NOT NULL,
  ` oid ` int(50) NOT NULL,
  ` dname ` varchar(50) NOT NULL,
  ` dblood ` varchar(50) NOT NULL,
  PRIMARY KEY (` did `, ` oid `)
);


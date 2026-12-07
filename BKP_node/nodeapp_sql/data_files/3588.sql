3588

Tue Oct 12 2021 10:59:40 GMT+0100 (GMT+01:00)

 select into table variable

DECLARE @ userData TABLE(
  name varchar(30) NOT NULL,
  oldlocation varchar(30) NOT NULL
);
INSERT INTO
  @ userData (name, oldlocation)
SELECT
  name,
  location
FROM
  myTable
  INNER JOIN otherTable ON...WHERE age > 30;


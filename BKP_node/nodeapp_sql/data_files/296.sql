296

Tue Oct 12 2021 10:54:03 GMT+0100 (GMT+01:00)

 add multiple field in table sql

ALTER TABLE
  employee
ADD
  (
    last_name VARCHAR(50) NOT NULL,
    first_name VARCHAR(40) NOT NULL
  );


1882

Tue Oct 12 2021 10:56:46 GMT+0100 (GMT+01:00)

 multiple foreign key sql

CREATE TABLE table1 (
  column1 int NOT NULL,
  column2 int NOT NULL,
  FOREIGN KEY(column1) REFERENCES table2(column3),
  FOREIGN KEY(column2) REFERENCES table3(column4)
);


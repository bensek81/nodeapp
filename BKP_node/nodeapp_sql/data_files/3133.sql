3133

Tue Oct 12 2021 10:58:53 GMT+0100 (GMT+01:00)

 postgres add foreign key to existing table

ALTER TABLE
  tblA
ADD
  COLUMN colA VARCHAR(10);
/* 1st add column */
ALTER TABLE
  tblA
ADD
  CONSTRAINT colA
  /* Make colA on tblA a foreign key */
  FOREIGN KEY (colA) REFERENCES tblB (colB);
/* colB must be a pk on tblB*/
UPDATE
  student
SET
  name = institute.inst_name
FROM
  institute
WHERE
  student.student_id = institute.inst_id;
CREATE TABLE so_items (
  so_id INTEGER,
...FOREIGN KEY (so_id) REFERENCES so_headers (id)
);
ALTER TABLE
  distributors
ADD
  CONSTRAINT distfk FOREIGN KEY (address) REFERENCES addresses (address) MATCH FULL;
CREATE TABLE orders (
  order_id SERIAL,
  dish_name TEXT,
  customer_id INTEGER REFERENCES customers (id)
);


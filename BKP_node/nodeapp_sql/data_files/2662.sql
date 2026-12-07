2662

Tue Oct 12 2021 10:58:05 GMT+0100 (GMT+01:00)

 oracle auto increment primary key

-- Use a sequence: CREATE SEQUENCE id_seq START WITH 1; INSERT INTO my_table (ID, VALUE) VALUES (id_seq.NEXTVAL, 'My value');
CREATE TABLE auto_increment_column_table (
  auto_increment_column_id NUMBER GENERATED ALWAYS AS IDENTITY,
  auto_increment_column_description VARCHAR2(50)
);


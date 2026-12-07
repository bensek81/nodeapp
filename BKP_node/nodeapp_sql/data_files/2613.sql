2613

Tue Oct 12 2021 10:58:00 GMT+0100 (GMT+01:00)

 oracle add auto increment column to existing table

-- Use a sequence: CREATE SEQUENCE id_seq START WITH 1; INSERT INTO my_table (ID, VALUE) VALUES (id_seq.NEXTVAL, 'My value');


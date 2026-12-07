3426

Tue Oct 12 2021 10:59:24 GMT+0100 (GMT+01:00)

 racle create auto increment column

-- Use a sequence: CREATE SEQUENCE id_seq START WITH 1; INSERT INTO my_table (ID, VALUE) VALUES (id_seq.NEXTVAL, 'My value');


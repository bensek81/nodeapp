1626

Tue Oct 12 2021 10:56:21 GMT+0100 (GMT+01:00)

 insert current date sql

INSERT INTO
  FOO (xpto)
VALUES
(TO_DATE('17/12/2015', 'DD/MM/YYYY'));
INSERT INTO
  my_table (last_updated)
VALUES
(NOW());
INSERT INTO
  my_table (last_updated)
VALUES
(sysdate);
-- Oracle INSERT INTO my_table (last_updated) VALUES(getdate());	-- SQL Server


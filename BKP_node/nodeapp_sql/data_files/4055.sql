4055

Tue Oct 12 2021 11:00:28 GMT+0100 (GMT+01:00)

 sql procedure oracle

CREATE
OR REPLACE PROCEDURE my_schema.my_procedure(param1 IN VARCHAR2) IS cnumber NUMBER;
BEGIN cnumber: = 10;
INSERT INTO
  my_table (num_field)
VALUES
  (param1 + cnumber);
COMMIT;
EXCEPTION
WHEN OTHERS THEN raise_application_error(
  -20001,
  'An error was encountered - ' | | sqlcode | | ' -ERROR- ' | | sqlerrm
);
END;


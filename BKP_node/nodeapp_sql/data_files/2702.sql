2702

Tue Oct 12 2021 10:58:09 GMT+0100 (GMT+01:00)

 oracle create procedure example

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
-- Oracle  -- EXAMPLE CREATE OR REPLACE PROCEDURE select_employees() BEGIN    select *     from employees     limit 1000; -- Remember, the delimiters within the stored procedure remain ; END;  /* SYNTAX CREATE OR REPLACE PROCEDURE <Your-procedure-name>(<argument1><argument2>...<argumentN>) BEGIN    <Code-that-stored-procedure-executes>; -- Remember, the delimiters within the stored procedure remain ; END; */


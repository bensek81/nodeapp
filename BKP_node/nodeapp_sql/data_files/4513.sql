4513

Tue Oct 12 2021 11:01:16 GMT+0100 (GMT+01:00)

 trigger in postgresql to change incoming entry

CREATE
or REPLACE FUNCTION func() RETURNS TRIGGER AS $ $ BEGIN NEW.columnname = 0;
RETURN NEW;
END;
$ $ LANGUAGE plpgsql;
-- Statement to make trigger to execute above code -- CREATE TRIGGER change_incoming BEFORE INSERT on Tablename  FOR EACH ROW EXECUTE PROCEDURE func();


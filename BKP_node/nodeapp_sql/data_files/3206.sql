3206

Tue Oct 12 2021 10:59:01 GMT+0100 (GMT+01:00)

 postgres trigger insert into another table

-- Trigger to update donatiom count in donor table whenever -- A new donation is made by that person  CREATE or REPLACE FUNCTION increase_count() RETURNS TRIGGER AS $$ BEGIN 	UPDATE donor SET dcount = dcount + 1 WHERE did = NEW.did; END $$ LANGUAGE plpgsql;    CREATE TRIGGER update_donation_count AFTER INSERT ON donation FOR EACH ROW EXECUTE PROCEDURE increase_count();
CREATE
OR REPLACE FUNCTION function_copy() RETURNS TRIGGER AS $ BODY $ BEGIN
INSERT INTO
  table2(id, name)
VALUES
(new.id, new.name);
RETURN new;
END;
$ BODY $ language plpgsql;
CREATE TRIGGER trig_copy AFTER INSERT ON table1 FOR EACH ROW EXECUTE PROCEDURE function_copy();


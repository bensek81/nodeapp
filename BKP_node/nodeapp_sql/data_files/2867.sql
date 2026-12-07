2867

Tue Oct 12 2021 10:58:26 GMT+0100 (GMT+01:00)

 oracle no data found error code

BEGIN
select
...into...EXCEPTION
  WHEN NO_DATA_FOUND THEN do_something
END;
NO_DATA_FOUND: ORA -01403


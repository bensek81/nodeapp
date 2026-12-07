746

Tue Oct 12 2021 10:54:49 GMT+0100 (GMT+01:00)

 cursor oracle

FOR b IN (
  SELECT
    *
  FROM
    sometable
) LOOP < < do something b.somevalue > >
END LOOP;


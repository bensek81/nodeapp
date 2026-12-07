3102

Tue Oct 12 2021 10:58:50 GMT+0100 (GMT+01:00)

 pl sql implicit cursor

FOR b IN (
  SELECT
    *
  FROM
    sometable
) LOOP < < do something b.somevalue > >
END LOOP;


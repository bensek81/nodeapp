1573

Tue Oct 12 2021 10:56:16 GMT+0100 (GMT+01:00)

 implicit cursors oracle

FOR b IN (
  SELECT
    *
  FROM
    sometable
) LOOP < < do something b.somevalue > >
END LOOP;


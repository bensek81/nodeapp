2065

Tue Oct 12 2021 10:57:06 GMT+0100 (GMT+01:00)

 mysql datetime with timezone offset

INSERT INTO
  table_name CONVERT_TZ(
    SUBSTR('2011-10-04 12:58:36 -0600', 1, 19),
    '+00:00',
    SUBSTR('2011-10-04 12:58:36 -0600', 20)
  );


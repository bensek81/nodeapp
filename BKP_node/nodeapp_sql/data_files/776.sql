776

Tue Oct 12 2021 10:54:53 GMT+0100 (GMT+01:00)

 date part mysql

mysql >
SELECT
  EXTRACT(
    YEAR
    FROM
      '2019-07-02'
  );
- > 2019 mysql >
SELECT
  EXTRACT(
    YEAR_MONTH
    FROM
      '2019-07-02 01:02:03'
  );
- > 201907 mysql >
SELECT
  EXTRACT(
    DAY_MINUTE
    FROM
      '2019-07-02 01:02:03'
  );
- > 20102 mysql >
SELECT
  EXTRACT(
    MICROSECOND - >
    FROM
      '2003-01-02 10:30:00.000123'
  );
- > 123


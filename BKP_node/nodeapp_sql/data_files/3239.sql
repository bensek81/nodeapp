3239

Tue Oct 12 2021 10:59:05 GMT+0100 (GMT+01:00)

 postgresql create table as select

CREATE TABLE films_recent AS
SELECT
  *
FROM
  films
WHERE
  date_prod >= '2002-01-01';


3307

Tue Oct 12 2021 10:59:12 GMT+0100 (GMT+01:00)

 postgresql random number

CREATE
OR REPLACE FUNCTION random_between(low INT, high INT) RETURNS INT AS $ $ BEGIN RETURN floor(random() * (high - low + 1) + low);
END;
$ $ language 'plpgsql' STRICT;
SELECT
  floor(random() * (h - l + 1) + l):: int;
insert into
  towns (code, article, name, department)
select
  left(md5(i:: text), 10),
  md5(random():: text),
  md5(random():: text),
  left(md5(random():: text), 4)
from
  generate_series(1, 1000000) s(i)


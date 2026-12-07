3342

Tue Oct 12 2021 10:59:16 GMT+0100 (GMT+01:00)

 primary key with prefix sql

create table # test (
  Id int identity(1, 1),
  Pid as 'PRE-' + REPLACE(STR(id, 7), SPACE(1), '0')
)
INSERT INTO
  # test DEFAULT
VALUES
INSERT INTO
  # test DEFAULT
VALUES
select
  *
From
  # test


1260

Tue Oct 12 2021 10:55:42 GMT+0100 (GMT+01:00)

 how to combine 2 tables in MySQL

SELECT
  user_id,
  user_name
FROM
  users
UNION
SELECT
  organization_id,
  organization_name
FROM
  organizations create table yourTableName (
    select
      *
    from
      yourTableName1
  )
UNION
(
  select
    *
  from
    yourTableName2
);


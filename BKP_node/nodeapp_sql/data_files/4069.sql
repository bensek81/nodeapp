4069

Tue Oct 12 2021 11:00:29 GMT+0100 (GMT+01:00)

 sql query to find duplicate email address

select
  Id,
  email,
From
  Person
Group BY
  Id,
  email
Having
  Count(*) > 1


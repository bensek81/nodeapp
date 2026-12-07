4279

Tue Oct 12 2021 11:00:50 GMT+0100 (GMT+01:00)

 sql show all users

# For the SQL Server Owner,
you should be able to use:
select
  suser_sname(owner_sid) as 'Owner',
  state_desc,
  *
from
  sys.databases # For a list of SQL Users:
select
  *
from
  master.sys.server_principals


3958

Tue Oct 12 2021 11:00:18 GMT+0100 (GMT+01:00)

 sql insert for each distinct value

insert into
  your_table (col1, col2, col3)
select
  distinct col1,
  'newval',
  col3
from
  your_table


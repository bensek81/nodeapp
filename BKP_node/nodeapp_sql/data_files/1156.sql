1156

Tue Oct 12 2021 10:55:31 GMT+0100 (GMT+01:00)

 group by mysql and concatenate string

mysql >
select
  Id,
  group_concat(Name SEPARATOR ',') as GroupConcatDemo
from
  GroupConcatenateDemo - >
group by
  Id;


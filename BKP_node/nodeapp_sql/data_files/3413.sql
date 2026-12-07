3413

Tue Oct 12 2021 10:59:23 GMT+0100 (GMT+01:00)

 query string starts with vowels

select
  city
from
  station
where
  city REGEXP "^[aeiou].*";


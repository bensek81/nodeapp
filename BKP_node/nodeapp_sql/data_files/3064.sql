3064

Tue Oct 12 2021 10:58:46 GMT+0100 (GMT+01:00)

 partition by in mysql

select
  challenge_id,
  h_id,
  h_name,
  score,
  dense_rank() over (
    partition by challenge_id
    order by
      score desc
  ) as "rank",
from
  hacker;


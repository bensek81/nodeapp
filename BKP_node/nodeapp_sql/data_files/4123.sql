4123

Tue Oct 12 2021 11:00:35 GMT+0100 (GMT+01:00)

 sql select first and last record of each group

select
  v.*
from
  (
    select
      v.*,
      row_number() over (
        partition by vehicleid,
        tripid
        order by
          datetime asc
      ) as seqnum_asc,
      row_number() over (
        partition by vehicleid,
        tripid
        order by
          datetime desc
      ) as seqnum_desc
    from
      vehicles v
  ) v
where
  seqnum_asc = 1
  or seqnum_desc = 1;


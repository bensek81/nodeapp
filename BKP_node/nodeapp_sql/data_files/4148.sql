4148

Tue Oct 12 2021 11:00:37 GMT+0100 (GMT+01:00)

 sql select where id not exists in another table

where
  ID not in(
    select
      ID
    from
      T2
    where
      HISTORY_FLG ! = 1
  )


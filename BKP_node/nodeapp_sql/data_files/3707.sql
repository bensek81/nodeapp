3707

Tue Oct 12 2021 10:59:52 GMT+0100 (GMT+01:00)

 spark sql concatenate string and int

select
  concat(
    '01/01/',
    extract(
      year
      from
        current_timestamp()
    ) - 5
  )
select
  concat('01/01/', 2020)


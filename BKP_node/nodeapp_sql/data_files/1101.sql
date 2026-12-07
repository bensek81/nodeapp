1101

Tue Oct 12 2021 10:55:26 GMT+0100 (GMT+01:00)

 get first monday of month sql

select
  DATEADD(
    wk,
    DATEDIFF(
      wk,
      0,
      dateadd(dd, 6 - datepart(day, getdate()), getdate())
    ),
    0
  ) --Change getdate to your variable


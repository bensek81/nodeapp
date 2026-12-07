600

Tue Oct 12 2021 10:54:35 GMT+0100 (GMT+01:00)

 convert utc to est sql

select
  CONVERT(
    datetime,
    SWITCHOFFSET(
      dateTimeField,
      DATEPART(
        TZOFFSET,
        dateTimeField AT TIME ZONE 'Eastern Standard Time'
      )
    )
  )
select
  [ MyUtcDate ] + getdate() - getutcdate()
from
  [ dbo ].[ mytable ]


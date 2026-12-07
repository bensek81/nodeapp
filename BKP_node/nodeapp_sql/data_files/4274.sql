4274

Tue Oct 12 2021 11:00:50 GMT+0100 (GMT+01:00)

 sql server utc to local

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
SELECT
  [ 'TIME COLUM TO CONVERT' ] AS [ UTC_TIME ],
  DATEADD(
    hh,
    DATEDIFF(hh, GETUTCDATE(), GETDATE()),
    [ 'TIME COLUM TO CONVERT' ]
  ) AS [ lOCAL_TIME ]
FROM
  [ 'TABLE NAME' ]
select
  [ MyUtcDate ] + getdate() - getutcdate()
from
  [ dbo ].[ mytable ]


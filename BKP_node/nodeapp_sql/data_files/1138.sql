1138

Tue Oct 12 2021 10:55:30 GMT+0100 (GMT+01:00)

 get yesterday date ISO in psql

SELECT
  cast(
    to_char (
      (now():: date -1):: timestamp at time zone 'UTC',
      'YYYY-MM-DD"T"HH24:MI:SS"Z"'
    ) as varchar
  )


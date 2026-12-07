885

Tue Oct 12 2021 10:55:03 GMT+0100 (GMT+01:00)

 distance calculator from lat long sql query

COALESCE(
  (
    6371 * acos(
      cos(radians({ $ latitude })) * cos(radians(` latitude `)) * cos(radians(` longitude `) - radians({ $ longitude })) + sin(radians({ $ latitude })) * sin(radians(` latitude `))
    )
  ),
  0
) AS distance


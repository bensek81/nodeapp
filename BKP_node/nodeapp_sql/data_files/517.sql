517

Tue Oct 12 2021 10:54:26 GMT+0100 (GMT+01:00)

 check message id sql server

SELECT
  message_id,
  language_id,
  severity,
  is_event_logged,
  [ text ]
FROM
  [ sys ].[ messages ]
WHERE
  message_id = 8134 GO


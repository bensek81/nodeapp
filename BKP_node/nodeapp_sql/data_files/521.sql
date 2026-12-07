521

Tue Oct 12 2021 10:54:27 GMT+0100 (GMT+01:00)

 check mysql timezone

# The query below returns the timezone of the current session.select timediff(
  now(),
  convert_tz(now(), @ @ session.time_zone, '+00:00')
);


1610

Tue Oct 12 2021 10:56:19 GMT+0100 (GMT+01:00)

 influxdb delete measurement based on date

# InfluxDB:
delete from
  measurement,
  based on time
DELETE FROM
  foo
WHERE
  time > '2014-06-30'
  and time < '2014-06-30 15:16:01'


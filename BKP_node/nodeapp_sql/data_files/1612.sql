1612

Tue Oct 12 2021 10:56:20 GMT+0100 (GMT+01:00)

 influxdb list all tags for a measurement

SHOW FIELD KEYS [ ON < database_name > ] [
FROM
  < measurement_name > ] # option a
) SHOW FIELD KEYS ON MyDatebase
FROM
  MyMesurement # option b
) use MyDatebase SHOW FIELD KEYS
FROM
  MyMesurement


398

Tue Oct 12 2021 10:54:14 GMT+0100 (GMT+01:00)

 athena drop partition

ALTER TABLE
  orders DROP PARTITION (dt = '2014-05-14', country = 'IN');
ALTER TABLE
  table_name DROP [ IF EXISTS ] PARTITION (partition_spec) [,
  PARTITION (partition_spec) ]


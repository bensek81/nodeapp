2422

Tue Oct 12 2021 10:57:41 GMT+0100 (GMT+01:00)

 mysql show table partitions

Copied mysql > SHOW CREATE TABLE trb3 \ G * * * * * * * * * * * * * * * * * * * * * * * * * * * 1.row * * * * * * * * * * * * * * * * * * * * * * * * * * * Table: trb3 Create Table: CREATE TABLE ` trb3 ` (
  ` id ` int(11) default NULL,
  ` name ` varchar(50) default NULL,
  ` purchased ` date default NULL
) ENGINE = MyISAM DEFAULT CHARSET = latin1 PARTITION BY RANGE (YEAR(purchased)) (
  PARTITION p0
  VALUES
    LESS THAN (1990) ENGINE = MyISAM,
    PARTITION p1
  VALUES
    LESS THAN (1995) ENGINE = MyISAM,
    PARTITION p2
  VALUES
    LESS THAN (2000) ENGINE = MyISAM,
    PARTITION p3
  VALUES
    LESS THAN (2005) ENGINE = MyISAM
) 1 row in
set
  (0.00 sec)


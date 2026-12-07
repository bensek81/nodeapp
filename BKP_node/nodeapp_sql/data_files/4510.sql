4510

Tue Oct 12 2021 11:01:15 GMT+0100 (GMT+01:00)

 trigger before insert sql code

CREATE TRIGGER trigger_name BEFORE INSERT ON table_name FOR EACH ROW trigger_body;
DELIMITER $ $ CREATE TRIGGER before_workcenters_insert BEFORE INSERT ON WorkCenters FOR EACH ROW BEGIN DECLARE rowcount INT;
SELECT
  COUNT(*) INTO rowcount
FROM
  WorkCenterStats;
IF rowcount > 0 THEN
UPDATE
  WorkCenterStats
SET
  totalCapacity = totalCapacity + new.capacity;
ELSE
INSERT INTO
  WorkCenterStats(totalCapacity)
VALUES
(new.capacity);
END IF;
END $ $ DELIMITER;


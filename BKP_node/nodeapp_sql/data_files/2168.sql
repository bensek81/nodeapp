2168

Tue Oct 12 2021 10:57:16 GMT+0100 (GMT+01:00)

 mysql get last day of month

SELECT
  LAST_DAY(CURDATE());
-- Current month SELECT LAST_DAY(CURDATE() - INTERVAL 1 MONTH);	-- Previous month SELECT LAST_DAY(CURDATE() + INTERVAL 1 MONTH);	-- Next month


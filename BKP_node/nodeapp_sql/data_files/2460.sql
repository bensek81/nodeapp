2460

Tue Oct 12 2021 10:57:45 GMT+0100 (GMT+01:00)

 mysql sysdate - 1 day

-- Sysdate in MySQL  SELECT SYSDATE();								-- 2021-07-13 06:12  SELECT DATE_ADD(SYSDATE(), INTERVAL 1 DAY);	-- 2021-07-14 06:12  SELECT DATE_ADD(SYSDATE(), INTERVAL -1 DAY);	-- 2021-07-12 06:12  SELECT DATE(SYSDATE());						-- 2021-07-13 00:00    -- &dArr; Test it &dArr; (Fiddle source link)


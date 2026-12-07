4462

Tue Oct 12 2021 11:01:11 GMT+0100 (GMT+01:00)

 sysdate in sql

-- Sysdate in MySQL  SELECT SYSDATE();								-- 2021-07-13 06:12  SELECT DATE_ADD(SYSDATE(), INTERVAL 1 DAY);	-- 2021-07-14 06:12  SELECT DATE_ADD(SYSDATE(), INTERVAL -1 DAY);	-- 2021-07-12 06:12  SELECT DATE(SYSDATE());						-- 2021-07-13 00:00    -- &dArr; Test it &dArr; (Fiddle source link)


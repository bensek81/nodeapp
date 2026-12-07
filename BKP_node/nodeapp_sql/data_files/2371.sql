2371

Tue Oct 12 2021 10:57:36 GMT+0100 (GMT+01:00)

 mysql select if zero

SELECT IF((SELECT CASE WHEN 1>0 THEN 'true' ELSE 'false' END),'true','false');


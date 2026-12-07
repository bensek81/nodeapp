2153

Tue Oct 12 2021 10:57:15 GMT+0100 (GMT+01:00)

 mysql function variable

CREATE PROCEDURE p(increment INT) BEGIN DECLARE counter INT DEFAULT 0;
WHILE counter < 10 DO -- ... do work ...     SET counter = counter + increment;   END WHILE; END;


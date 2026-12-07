2103

Tue Oct 12 2021 10:57:10 GMT+0100 (GMT+01:00)

 mysql drop table cascade

SET
  FOREIGN_KEY_CHECKS = 0;
drop table if exists < your_1st_table >;
drop table if exists < your_2nd_table >;
SET
  FOREIGN_KEY_CHECKS = 1;


1159

Tue Oct 12 2021 10:55:32 GMT+0100 (GMT+01:00)

 group concat limit mysql

/ / if you can want increase the group_contat max length
SET
  SESSION group_concat_max_len = 1000000;
DB:: statement('SET GLOBAL group_concat_max_len = 1000000');


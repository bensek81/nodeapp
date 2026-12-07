2333

Tue Oct 12 2021 10:57:32 GMT+0100 (GMT+01:00)

 mysql remove only full group by permanently

mysql >
SET
  GLOBAL sql_mode = (
    SELECT
      REPLACE(@ @ sql_mode, 'ONLY_FULL_GROUP_BY', '')
  );
sudo nano / etc / mysql / mysql.conf.d / mysqld.cnf [ mysqld ] #
Add
  this line in last # ----------------------- sql_mode=STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION #-----------------------  #Save file and exit sudo systemctl restart mysql


623

Tue Oct 12 2021 10:54:37 GMT+0100 (GMT+01:00)

 could not find driver (SQL: SHOW FULL TABLES WHERE table type = 'BASE TABLE')

You might need to comment out the following in your php.ini file.;
extension = pdo_mysql.so # # # # # # # # # # # # #
OR # # # # # # # # # # # # # # Other solution might be you may have a missing dependency If you can,
run: composer
update
  composer require doctrine / dbal sudo apt - get install php - sqlite3


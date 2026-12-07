2126

Tue Oct 12 2021 10:57:12 GMT+0100 (GMT+01:00)

 mysql export database command line

mysqldump - u username - p dbname > dbexport.sql mysqldump - uroot - p root YourDatabaseName > WantedSQLFile.sql mysqldump --databases --user=root --password your_db_name > export_into_db.sql
mysqldump - u [ username ] - p [ database - you - want - to - dump ] > [ path - to - place - data - dump ]
set
  path = c: \ wamp \ bin \ mysql \ mysql5.1.36 \ bin


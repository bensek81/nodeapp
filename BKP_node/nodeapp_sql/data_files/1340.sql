1340

Tue Oct 12 2021 10:55:50 GMT+0100 (GMT+01:00)

 how to export only procedures mysql

# specific database mysqldump - h the_host - u the_user - p - n - d - t --routines --triggers the_database_name > the_routines.sql # all databases mysqldump -h the_host -u the_user -p -n -d -t --routines --triggers --all-databases > the_routines.sql


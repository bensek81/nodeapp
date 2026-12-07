2431

Tue Oct 12 2021 10:57:42 GMT+0100 (GMT+01:00)

 mysql shutdown unexpectedly xampp

STOP ! Please do NOT delete ibdata1 file ! Deleting this file is like playing a Russian roulette with your databases,
it could work
and restablish everything,
but also,
probably could leave unusable every database you have.Instead,
first try using the MySQL backup folder which is included with XAMPP.So do the next: Rename the folder mysql / data to mysql / data_old (you can use any name) Create a new folder mysql / data Copy the content that resides in mysql / backup to the new mysql / data folder Copy all your database folders that are in mysql / data_old to mysql / data (
  skipping the mysql,
  performance_schema,
  and phpmyadmin folders
  from
    data_old
) Finally copy the ibdata1 file
from
  mysql / data_old
  and replace it inside mysql / data folder Start MySQL
from
  XAMPP control panel
  And,
  voil & agrave;
! So,
before deleting files,
first try to do what the error message in XAMPP message panel recommend you to do,
using the MySQL backup folder which is included with XAMPP.So do the next: Rename the folder mysql / data to mysql / data_old (you can use any name) Create a new folder mysql / data Copy the content that resides in mysql / backup to the new mysql / data folder Copy all your database folders that are in mysql / data_old to mysql / data (
  skipping the mysql,
  performance_schema,
  and phpmyadmin folders
  from
    data_old
) Finally copy the ibdata1 file
from
  mysql / data_old
  and replace it inside mysql / data folder Start MySQL
from
  XAMPP control panel
  And,
  voil & agrave;
.No databases lost,
no ports changed,
no run as administrator,
no force recovery,
no kill mysqld process,
no restoring
from
  previous versions,
  no more errors.1.Exit Xampp
  and navigate to xampp / mysql / data directory 2.delete the ibdata1 file 3.restart the XAMPP server
  or 1.Exit Xampp
  and navigate to xampp / mysql / data directory 2.delete the ibdata1,
  ib_logfile0,
  ib_logfile1,
  ib_logfile101 files 3.restart the XAMPP server
  or Try to check the error log at the installed location: / xampp / mysql / data / mysql_error.log This can help you better debug the problem.Also Note: 1.XAMPP might hit into port issue
  when you have skype also running.2.There is a federated plugin issue that is common.1.Exit Xampp
  and navigate to xampp / mysql / data directory 2.delete the ibdata1 file 3.restart the XAMPP server
  or 1.Exit Xampp
  and navigate to xampp / mysql / data directory 2.delete the ibdata1,
  ib_logfile0,
  ib_logfile1,
  ib_logfile101 files 3.restart the XAMPP server
  or Try to check the error log at the installed location: / xampp / mysql / data / mysql_error.log go to Xampp
  and navigate to xampp / mysql / data directory delete all files
  and dir
  and paste files in backup directory


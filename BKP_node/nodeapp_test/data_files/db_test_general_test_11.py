==============================
export and import XML data using the mysql monitor.   
==============================
mysql -uroot -p --xml -e 'SELECT * FROM mydb.Cars' > /tmp/cars.xml

The mysql monitor has an --xml option, which enables us to dump data in XML format. The -e option executes a statement and quits the monitor. 

mysql> TRUNCATE Cars;

mysql> LOAD XML /tmp/cars.xml INTO TABLE Cars;
We truncate the Cars table. We load data from the XML file. Note that LOAD XML statement is available for MySQL 5.5 and newer
  
==============================
11 at  Wed Sep 15 2021 11:27:12 GMT+0100 (GMT+01:00)
==============================

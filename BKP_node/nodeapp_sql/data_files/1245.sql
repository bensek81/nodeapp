1245

Tue Oct 12 2021 10:55:41 GMT+0100 (GMT+01:00)

 how to check mysql version ubuntu

# Type mysql --version #to see if it is installed.
SHOW VARIABLES LIKE "%version%";
+ -------------------------+------------------------------------------+ | Variable_name           | Value                                    | +-------------------------+------------------------------------------+ | protocol_version        | 10                                       | | version                 | 5.0.27-standard                          | | version_comment         | MySQL Community Edition - Standard (GPL) | | version_compile_machine | i686                                     | | version_compile_os      | pc-linux-gnu                             | +-------------------------+------------------------------------------+ 5 rows in set (0.04 sec)
# Console: mysql - V mysql --version # Query: SHOW VARIABLES LIKE "%version%"; # PHPMyAdmin Interface, on the right side: > Database server > Server version
Mysql version mysql - V


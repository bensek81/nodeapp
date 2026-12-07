2517

Tue Oct 12 2021 10:57:50 GMT+0100 (GMT+01:00)

 mysql version query

# console mysql --version mysql -V  # sql query SHOW VARIABLES LIKE &lsquo;%version%&rsquo;;
SHOW VARIABLES LIKE "%version%";
+ -------------------------+------------------------------------------+ | Variable_name           | Value                                    | +-------------------------+------------------------------------------+ | protocol_version        | 10                                       | | version                 | 5.0.27-standard                          | | version_comment         | MySQL Community Edition - Standard (GPL) | | version_compile_machine | i686                                     | | version_compile_os      | pc-linux-gnu                             | +-------------------------+------------------------------------------+ 5 rows in set (0.04 sec)
# Console: mysql - V mysql --version # Query: SHOW VARIABLES LIKE "%version%"; # PHPMyAdmin Interface, on the right side: > Database server > Server version
Mysql version mysql - V SHOW VARIABLES LIKE & lsquo;
% version % & rsquo;
;
mysqld --version


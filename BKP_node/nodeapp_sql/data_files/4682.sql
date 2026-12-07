4682

Tue Oct 12 2021 11:01:32 GMT+0100 (GMT+01:00)

 what is my mysql version

# console mysql --version mysql -V  # sql query SHOW VARIABLES LIKE &lsquo;%version%&rsquo;;
SHOW VARIABLES LIKE "%version%";
+ -------------------------+------------------------------------------+ | Variable_name           | Value                                    | +-------------------------+------------------------------------------+ | protocol_version        | 10                                       | | version                 | 5.0.27-standard                          | | version_comment         | MySQL Community Edition - Standard (GPL) | | version_compile_machine | i686                                     | | version_compile_os      | pc-linux-gnu                             | +-------------------------+------------------------------------------+ 5 rows in set (0.04 sec)
mysql - V Mysql version mysql - V mysqld --version


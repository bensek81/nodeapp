3579

Tue Oct 12 2021 10:59:39 GMT+0100 (GMT+01:00)

 select first character of string mySql

mysql >
SELECT
  pub_name,
  LEFT(pub_name, 5) - >
FROM
  publisher;
+ ------------------------------+-------------------+ | pub_name                     | LEFT(pub_name, 5) | +------------------------------+-------------------+ | Jex Max Publication          | Jex M             |  | BPP Publication              | BPP P             |  | New Harrold Publication      | New H             |  | Ultra Press Inc.             | Ultra             |  | Mountain Publication         | Mount             |  | Summer Night Publication     | Summe             |  | Pieterson Grp. of Publishers | Piete             |  | Novel Publisher Ltd.         | Novel             |  +------------------------------+-------------------+ 8 rows in set (0.00 sec)


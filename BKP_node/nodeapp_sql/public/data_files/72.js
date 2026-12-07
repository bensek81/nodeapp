72

Tue Oct 12 2021 09:53:40 GMT+0000 (temps universel coordonné)

 Duplicating a MySQL table with all the data Command

CREATE TABLE `new_table`(id INT(11) auto_increment primary key) SELECT old_table.name, old_table.group, old_table.floor, old_table.age from old_table;


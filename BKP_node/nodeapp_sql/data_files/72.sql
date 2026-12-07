72

Tue Oct 12 2021 10:53:40 GMT+0100 (GMT+01:00)

 Duplicating a MySQL table with all the data Command

CREATE TABLE ` new_table ` (id INT(11) auto_increment primary key)
SELECT
  old_table.name,
  old_table.group,
  old_table.floor,
  old_table.age
from
  old_table;


4394

Tue Oct 12 2021 11:01:03 GMT+0100 (GMT+01:00)

 sqlite reset autoincrement

delete from
  your_table;
delete from
  sqlite_sequence
where
  name = 'your_table';
db.delete(
  "SQLITE_SEQUENCE",
  "NAME = ?",
  new String [ ] { TABLE_NAME }
);
/* when deleting or adding rows with AUTOINCREMENT used to reset counter  to biggest primary key in table Author Akhilesh Dhar Dubey */
UPDATE
  ` sqlite_sequence `
SET
  ` seq ` = 0
WHERE
  ` name ` = 'table_name';


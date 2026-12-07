609

Tue Oct 12 2021 10:54:36 GMT+0100 (GMT+01:00)

 copy from one table to another postgres using matching column

UPDATE
  Table2 --format schema.table_name SET  ref_id2 = table1.ref_id1 FROM table1 -- mention schema name WHERE table1.id = table2.id AND  table1.a_ref1 = table2.b_ref1;


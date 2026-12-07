838

Tue Oct 12 2021 10:54:59 GMT+0100 (GMT+01:00)

 delete oracle

DELETE FROM
  customers
WHERE
  last_name = 'Smith';
DELETE FROM
  my_table;
-- all rows DELETE FROM my_table WHERE my_id = 12345; DELETE FROM my_table WHERE my_id IN (SELECT id2 FROM my_table2); COMMIT;		-- don't forget it...


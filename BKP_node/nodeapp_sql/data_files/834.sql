834

Tue Oct 12 2021 10:54:58 GMT+0100 (GMT+01:00)

 delete from subquery oracle

DELETE FROM
  my_table;
-- all rows, commit needed TRUNCATE TABLE my_table;	-- all rows, no possible rollback DELETE FROM my_table WHERE my_id = 12345; DELETE FROM my_table WHERE my_id IN (SELECT id2 FROM my_table2); COMMIT;		-- don't forget it...


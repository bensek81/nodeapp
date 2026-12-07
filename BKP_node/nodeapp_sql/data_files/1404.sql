1404

Tue Oct 12 2021 10:55:56 GMT+0100 (GMT+01:00)

 how to insert same table data using mysql query

Use INSERT...SELECT:
insert into
  your_table (c1, c2,...)
select
  c1,
  c2,
...from your_table
where
  id = 1


333

Tue Oct 12 2021 10:54:07 GMT+0100 (GMT+01:00)

 alter constraint postgres

/* Drop your constraint */
alter table
  yourtable drop constraint constraint_name;
/* Create new constraint */
alter table
  yourtable
add
  constraint "constraint_name" FOREIGN KEY (some_id) REFERENCES yourtable(some_id) on delete cascade;


3488

Tue Oct 12 2021 10:59:30 GMT+0100 (GMT+01:00)

 restart identity cascade

TRUNCATE < table_name > RESTART IDENTITY CASCADE;
--RESTART will reset the identity sequence --CASCADE all tables that have a foreign key reference to  --table_name will be truncated as well
TRUNCATE bigtable,
fattable RESTART IDENTITY;


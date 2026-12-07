3312

Tue Oct 12 2021 10:59:13 GMT+0100 (GMT+01:00)

 postgresql reset sequence

ALTER SEQUENCE < tablename > _ < id > _seq RESTART WITH 1 alter sequence < tableName > _id_seq restart with 1;
For an instance,
we have a table named "groups"
and we need to reset the id sequence with 1.alter sequence groups_id_seq restart with 1;


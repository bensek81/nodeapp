2986

Tue Oct 12 2021 10:58:39 GMT+0100 (GMT+01:00)

 oracle swap partition

-- ORACLE partition swap ALTER TABLE target_table EXCHANGE PARTITION target_partition WITH TABLE source_table; /* . source_table and target_table have the same structure  	(columns, data types, respect constraints). . indexes have to be rebuilt */


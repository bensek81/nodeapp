195

Tue Oct 12 2021 09:53:52 GMT+0000 (temps universel coordonné)

 SELECT LOCKED FROM public.databasechangeloglock WHERE ID=1

UPDATE DATABASECHANGELOGLOCK SET LOCKED = FALSE, LOCKGRANTED = null, LOCKEDBY = null where ID = 1;


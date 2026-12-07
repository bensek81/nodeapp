4320

Tue Oct 12 2021 11:00:54 GMT+0100 (GMT+01:00)

 sql trying to delete database in use

alter database [ MyDatbase ]
set
  single_user with rollback immediate drop database [ MyDatabase ]


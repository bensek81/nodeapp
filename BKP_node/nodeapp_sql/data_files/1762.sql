1762

Tue Oct 12 2021 10:56:34 GMT+0100 (GMT+01:00)

 list all triggers on sql server database

SELECT
  name,
  is_instead_of_trigger
FROM
  sys.triggers
WHERE
  type = 'TR';
SELECT
  sysobjects.name AS trigger_name,
  USER_NAME(sysobjects.uid) AS trigger_owner,
  s.name AS table_schema,
  OBJECT_NAME(parent_obj) AS table_name,
  OBJECTPROPERTY(id, 'ExecIsUpdateTrigger') AS isupdate,
  OBJECTPROPERTY(id, 'ExecIsDeleteTrigger') AS isdelete,
  OBJECTPROPERTY(id, 'ExecIsInsertTrigger') AS isinsert,
  OBJECTPROPERTY(id, 'ExecIsAfterTrigger') AS isafter,
  OBJECTPROPERTY(id, 'ExecIsInsteadOfTrigger') AS isinsteadof,
  OBJECTPROPERTY(id, 'ExecIsTriggerDisabled') AS [ disabled ]
FROM
  sysobjects
  INNER JOIN sysusers ON sysobjects.uid = sysusers.uid
  INNER JOIN sys.tables t ON sysobjects.parent_obj = t.object_id
  INNER JOIN sys.schemas s ON t.schema_id = s.schema_id
WHERE
  sysobjects.type = 'TR'


1805

Tue Oct 12 2021 10:56:38 GMT+0100 (GMT+01:00)

 mariadb change column type

ALTER TABLE
  Schema.TableName CHANGE COLUMN CurrentTableName NewTableName MEDIUMTEXT DEFAULT NULL COMMENT '(DC2Type:json_array)';


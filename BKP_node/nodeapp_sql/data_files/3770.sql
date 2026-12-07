3770

Tue Oct 12 2021 10:59:59 GMT+0100 (GMT+01:00)

 sql change column name based on value

ALTER TABLE
  "table_name" RENAME COLUMN "column 1" TO "column 2";
SELECT
  CASE
    lower(col1)
    WHEN 'agree' THEN 'Ok'
    ELSE CASE
      WHEN col2 = 1 THEN 'Ko'
      ELSE 'Maybe'
    END
  END AS my_result
FROM
  table_name;
ALTER TABLE
  ` table_name ` CHANGE ` old_name ` ` new_name ` VARCHAR(10) CHARACTER
SET
  utf8 COLLATE utf8_general_ci NULL DEFAULT NULL;


1403

Tue Oct 12 2021 10:55:56 GMT+0100 (GMT+01:00)

 how to insert multiple records at once in sql acess

INSERT INTO
  target_table (column_name1, column_name2)
SELECT
  column_name1,
  column_name2
FROM
  (
    SELECT
      tableNameColumn AS column_name1,
      tableNameColumn2
    FROM
      tableName,
      tableName2
    WHERE
      tableNameColumn = 3
      AND tableNameColumn2 = 1
    UNION ALL
    SELECT
      tableNameColumn AS column_name1,
      tableNameColumn2
    FROM
      tableName,
      tableName2
    WHERE
      tableNameColumn = 3
      AND tableNameColumn2 = 1
  ) AS TMP example:
INSERT INTO
  ProgKnowledge (UserID, ProgramID)
SELECT
  UserID,
  ProgramID
FROM
  (
    SELECT
      Users.ID AS UserID,
      Programs.ProgramID
    FROM
      Users,
      Programs
    WHERE
      Programs.ProgramID = 3
      AND Users.ID = 1
    UNION ALL
    SELECT
      Users.ID AS UserID,
      Programs.ProgramID
    FROM
      Users,
      Programs
    WHERE
      Programs.ProgramID = 4
      AND Users.ID = 1
  ) AS
add
;


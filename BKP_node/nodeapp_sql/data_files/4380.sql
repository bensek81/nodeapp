4380

Tue Oct 12 2021 11:01:02 GMT+0100 (GMT+01:00)

 sqlite create table if not exists

CREATE TABLE IF NOT EXISTS some_table (id INTEGER PRIMARY KEY AUTOINCREMENT,...);
INSERT INTO
  example(column1, column2)
SELECT
  value_to_insert1,
  value_to_insert2
WHERE
  NOT EXISTS(
    SELECT
      1
    FROM
      example
    WHERE
      column1 = value_to_insert
      AND column2 = value_to_insert
  );
CREATE TABLE [ IF NOT EXISTS ] [ schema_name ].table_name (
  column_1 data_type PRIMARY KEY,
  column_2 data_type NOT NULL,
  column_3 data_type DEFAULT 0,
  table_constraints
) [ WITHOUT ROWID ];
CREATE TABLE IF NOT EXISTS [ schema_name ].table_name (...);
CREATE TABLE IF NOT EXISTS some_table (id INTEGER PRIMARY KEY AUTOINCREMENT,...);


715

Tue Oct 12 2021 10:54:46 GMT+0100 (GMT+01:00)

 create table sqlite

CREATE TABLE [ IF NOT EXISTS ] [ schema_name ].table_name (
  column_1 data_type PRIMARY KEY,
  column_2 data_type NOT NULL,
  column_3 data_type DEFAULT 0,
  table_constraints
) [ WITHOUT ROWID ];
CREATE TABLE IF NOT EXISTS [ schema_name ].table_name (...);
CREATE TABLE IF NOT EXISTS some_table (id INTEGER PRIMARY KEY AUTOINCREMENT,...);
db.run(
  'CREATE IF NOT EXISTS TABLE users(name TEXT NOT NULL)'
);
UPDATE
  Table1
set
  Name = (
    select
      t2.Name
    from
      Table2 t2
    where
      t2.id = Table1.id
  )


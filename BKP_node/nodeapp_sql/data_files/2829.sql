2829

Tue Oct 12 2021 10:58:22 GMT+0100 (GMT+01:00)

 oracle list columns in schema

-- Depending on connected user grants: SELECT * FROM USER_TAB_COLS WHERE TABLE_NAME = 'my_table';	-- User tables SELECT * FROM ALL_TAB_COLS WHERE TABLE_NAME = 'my_table';	-- Available to user SELECT * FROM DBA_TAB_COLS WHERE TABLE_NAME = 'my_table';	-- All schemas  -- Columns from all tables in a schema (adapt with USER_..., DBA_... or ALL_...): SELECT c.TABLE_NAME, c.DATA_TYPE FROM ALL_TAB_COLS c JOIN ALL_TABLES t ON t.OWNER = c.OWNER WHERE OWNER = 'my_schema';
SELECT
  *
FROM
  all_tab_cols;
-- Depending on schema grants: SELECT * FROM USER_TAB_COLS WHERE TABLE_NAME = 'my_table';	-- User tables SELECT * FROM ALL_TAB_COLS WHERE TABLE_NAME = 'my_table';	-- Access granted SELECT * FROM DBA_TAB_COLS WHERE TABLE_NAME = 'my_table';	-- All schemas  -- Columns from all tables in a schema (or USER_..., DBA_... instead of ALL_...): SELECT c.TABLE_NAME, c.DATA_TYPE FROM ALL_TAB_COLS c JOIN ALL_TABLES t ON t.OWNER = c.OWNER WHERE OWNER = 'my_schema';


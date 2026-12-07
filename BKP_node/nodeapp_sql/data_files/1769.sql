1769

Tue Oct 12 2021 10:56:35 GMT+0100 (GMT+01:00)

 list tables sqlite

> sqlite3 c: \ db \ my_base -- opens database sqlite> .tables								-- all tables sqlite> .table '%es'						-- tables ending with 'es' -- Via SQL: SELECT name FROM  sqlite_master  WHERE type ='table' AND name NOT LIKE 'sqlite_%';


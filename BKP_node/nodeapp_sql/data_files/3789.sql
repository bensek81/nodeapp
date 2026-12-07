3789

Tue Oct 12 2021 11:00:01 GMT+0100 (GMT+01:00)

 sql common columns

-- NB: Applicable for Oracle and PL/SQL only  select *  from all_tab_cols A where     A.COLUMN_NAME in     (       select B.column_name       from all_tab_cols B       where B.table_name = 'YourFirstTable'    )    and A.table_name != 'YourFirstTable'    and A.TABLE_NAME = 'YourSecondTable';


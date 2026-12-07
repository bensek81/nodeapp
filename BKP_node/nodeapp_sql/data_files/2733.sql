2733

Tue Oct 12 2021 10:58:13 GMT+0100 (GMT+01:00)

 oracle ddl

-- 4000 characters max SELECT dbms_metadata.get_ddl('PROCOBJ', 'job_name', 'owner') FROM DUAL; SELECT dbms_metadata.get_ddl('PROCOBJ', 'program_name', 'owner') FROM DUAL; SELECT dbms_metadata.get_ddl('TABLE', 'table_name', 'owner') FROM DUAL; SELECT dbms_metadata.get_ddl('VIEW', 'view_name', 'owner') FROM DUAL;  SELECT dbms_metadata.get_ddl('PACKAGE', 'pkg_name', 'owner') FROM DUAL;  SELECT dbms_metadata.get_ddl('PROCEDURE', 'proc_name', 'owner') FROM DUAL;   SELECT dbms_metadata.get_ddl('INDEX', 'index_name', 'owner') FROM DUAL; SELECT dbms_metadata.get_ddl('TYPE', 'type_name', 'owner') FROM DUAL;
-- Views (use USER_VIEWS or DBA_VIEWS if needed): SELECT TEXT FROM ALL_VIEWS WHERE upper(VIEW_NAME) LIKE upper('%VIEW_NAME%'); -- Or: SELECT dbms_metadata.get_ddl('VIEW', 'VIEW_NAME', 'OWNER_NAME') FROM DUAL;  -- Materialized views (use USER_VIEWS or DBA_VIEWS if needed): SELECT QUERY FROM ALL_MVIEWS WHERE upper(MVIEW_NAME) LIKE upper('%VIEW_NAME%'); -- Or: SELECT dbms_metadata.get_ddl('MATERIALIZED_VIEW', 'VIEW_NAME', 'OWNER_NAME')  FROM DUAL;


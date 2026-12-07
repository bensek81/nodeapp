2907

Tue Oct 12 2021 10:58:30 GMT+0100 (GMT+01:00)

 oracle search view code

SELECT
  *
FROM
  all_source -- or user_source or dba_source WHERE upper(text) LIKE '%MY TEXT%' 	AND TYPE IN ('FUNCTION','PROCEDURE','PACKAGE') ORDER BY owner, name, type, line;
  -- Views (use USER_VIEWS or DBA_VIEWS if needed): SELECT TEXT FROM ALL_VIEWS WHERE upper(VIEW_NAME) LIKE upper('%VIEW_NAME%'); -- Or: SELECT dbms_metadata.get_ddl('VIEW', 'FLEX_TRADE_AGREG', 'OWNER_NAME')  	FROM DUAL;  -- Materialized views (use USER_VIEWS or DBA_VIEWS if needed): SELECT QUERY FROM ALL_MVIEWS WHERE upper(MVIEW_NAME) LIKE upper('%VIEW_NAME%'); -- Or: SELECT dbms_metadata.get_ddl('MATERIALIZED_VIEW', 'VIEW_NAME', 'OWNER_NAME')  FROM DUAL;


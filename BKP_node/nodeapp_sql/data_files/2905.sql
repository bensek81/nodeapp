2905

Tue Oct 12 2021 10:58:30 GMT+0100 (GMT+01:00)

 oracle search stored procedures for text

SELECT
  *
FROM
  all_source -- or user_source or dba_source WHERE upper(text) LIKE '%MY TEXT%' 	AND TYPE IN ('FUNCTION','PROCEDURE','PACKAGE') ORDER BY owner, name, type, line;


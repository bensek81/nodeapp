3565

Tue Oct 12 2021 10:59:38 GMT+0100 (GMT+01:00)

 select all source oracle

select
  *
from
  all_source
where
  lower(text) like lower('%Some source%');
SELECT
  *
FROM
  all_source -- or user_source or dba_source WHERE upper(text) LIKE '%MY TEXT%' ORDER BY owner, name, type, line;


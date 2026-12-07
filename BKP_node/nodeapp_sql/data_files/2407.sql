2407

Tue Oct 12 2021 10:57:40 GMT+0100 (GMT+01:00)

 mysql show column data types

SELECT
  DATA_TYPE
from
  INFORMATION_SCHEMA.COLUMNS
where
  table_schema = & rsquo;
yourDatabaseName & rsquo;
and table_name = & rsquo;
yourTableName & rsquo;
.

